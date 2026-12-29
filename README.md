# Drive Shared Remover

By **Mouai Houcine**.

This Google Apps Script helps remove files and folders shared with you from your Google Drive account by removing your direct viewer/editor permission.

## How to use
1. Open [Google Apps Script](https://script.google.com/).
2. Create a new project and paste `Code.gs`.
3. Run `removeSharedDriveItems` and approve Drive access.
4. Check the execution log.

## Important
If a file was opened only through an "anyone with the link" share, Google may not give you a direct permission to remove. In that case, open Google Drive, go to **Shared with me**, right-click the item, and choose **Remove from view**. This removes it from your account view without deleting the owner's original file.
