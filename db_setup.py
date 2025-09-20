from __future__ import annotations
import os
import sys
from pathlib import Path
from typing import Optional, Union
import dropbox
from dotenv import load_dotenv


class LoftDatabase:
    def __init__(self) -> None:
        self.dbx: Optional[dropbox.Dropbox] = None
        self.setup()

    def setup(self) -> None:
        load_dotenv()
        DROPBOX_ACCESS_TOKEN: Optional[str] = os.getenv("DROPBOX_ACCESS_TOKEN")
        if DROPBOX_ACCESS_TOKEN is None:
            raise ValueError("Missing DROPBOX_ACCESS_TOKEN in .env file")
    
        self.dbx = dropbox.Dropbox(DROPBOX_ACCESS_TOKEN)
        self.APP_FOLDER: str = "/redis-data"

    def upload_dir(self, local_dir: Union[str, Path]) -> None:
        """
        Uploads all files and folders from local_dir to Dropbox.
        Root-level files go directly into APP_FOLDER.
        Subfolders are preserved.
        """
        local_folder_path: Path = Path(local_dir)
        if not local_folder_path.exists():
            raise FileNotFoundError(f"Local directory {local_dir} does not exist.")

        for root, dirs, files in os.walk(local_folder_path):
            relative_path: str = os.path.relpath(root, local_folder_path)

            # Root-level → /loft_database
            if relative_path == ".":
                current_dropbox_path: str = self.APP_FOLDER
            else:
                current_dropbox_path: str = f"{self.APP_FOLDER}/{relative_path.replace(os.sep, '/')}"

                # Ensure folder exists in Dropbox
                try:
                    self.dbx.files_create_folder_v2(current_dropbox_path)
                    print(f"Created folder in Dropbox: {current_dropbox_path}")
                except dropbox.exceptions.ApiError as err:
                    if err.error.get_path().is_conflict():
                        print(f"Folder already exists in Dropbox: {current_dropbox_path}")
                    else:
                        raise err

            # Upload files
            for filename in files:
                local_file_path: Path = Path(root) / filename
                dropbox_file_path: str = f"{current_dropbox_path}/{filename}".replace("\\", "/")

                with open(local_file_path, "rb") as f:
                    try:
                        self.dbx.files_upload(
                            f.read(),
                            dropbox_file_path,
                            mode=dropbox.files.WriteMode("overwrite"),
                        )
                        print(f"Uploaded file: {local_file_path} → {dropbox_file_path}")
                    except dropbox.exceptions.ApiError as err:
                        print(f"Error uploading {local_file_path}: {err}")


    def download(self, local_dir: Union[str, Path]) -> None:
        """
        Downloads all files and folders from the Dropbox APP_FOLDER
        into the given local_dir, preserving structure.
        """
        if self.dbx is None:
            raise RuntimeError("Dropbox client not initialized")

        local_root: Path = Path(local_dir)
        local_root.mkdir(parents=True, exist_ok=True)

        # List all entries under the app folder
        try:
            result = self.dbx.files_list_folder(self.APP_FOLDER, recursive=True)
        except dropbox.exceptions.ApiError as err:
            raise RuntimeError(f"Failed to list Dropbox folder {self.APP_FOLDER}: {err}")

        entries = result.entries
        while result.has_more:
            result = self.dbx.files_list_folder_continue(result.cursor)
            entries.extend(result.entries)

        for entry in entries:
            if isinstance(entry, dropbox.files.FileMetadata):
                # Construct local file path
                relative_path = entry.path_display.lstrip("/")  # e.g. loft_database/redis.conf
                local_path = local_root / Path(relative_path).relative_to(self.APP_FOLDER.lstrip("/"))

                # Ensure directory exists
                local_path.parent.mkdir(parents=True, exist_ok=True)

                # Download file
                try:
                    md, res = self.dbx.files_download(entry.path_lower)
                    with open(local_path, "wb") as f:
                        f.write(res.content)
                    print(f"⬇️ Downloaded {entry.path_display} → {local_path}")
                except dropbox.exceptions.ApiError as err:
                    print(f"Error downloading {entry.path_display}: {err}")
            elif isinstance(entry, dropbox.files.FolderMetadata):
                # Create empty folder locally if needed
                relative_path = entry.path_display.lstrip("/")
                local_path = local_root / Path(relative_path).relative_to(self.APP_FOLDER.lstrip("/"))
                local_path.mkdir(parents=True, exist_ok=True)
                print(f"📁 Created local folder: {local_path}")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python dropbox_sync.py <local_directory>")
        sys.exit(1)

    local_dir: str = sys.argv[1]

    loft_db: LoftDatabase = LoftDatabase()
    print(f"App Folder: {loft_db.APP_FOLDER}")

    loft_db.download(local_dir)
