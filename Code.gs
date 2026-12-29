/**
 * Drive Shared Remover by Mouai Houcine
 * Removes your direct viewer/editor permission from files shared with you.
 * Files accessed only through a link may still need Drive > Shared with me >
 * right-click > Remove from view.
 */
function removeSharedDriveItems() {
  const me = Session.getActiveUser().getEmail();
  let removed = 0, noDirectPermission = 0, total = 0;
  const files = DriveApp.searchFiles("sharedWithMe = true and trashed = false");
  while (files.hasNext()) {
    const file = files.next();
    total++;
    try {
      const viewers = file.getViewers().map(u => u.getEmail());
      const editors = file.getEditors().map(u => u.getEmail());
      if (viewers.includes(me)) { file.removeViewer(me); removed++; }
      else if (editors.includes(me)) { file.removeEditor(me); removed++; }
      else noDirectPermission++;
    } catch (e) { Logger.log(file.getName() + ': ' + e); }
  }
  Logger.log({total, removed, noDirectPermission});
}
