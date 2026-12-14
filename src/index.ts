// Generated from Labre REST v1.
import { Transport, type Params } from './transport.js';
export { LabreError, type Options, type Params } from './transport.js';
export class LabreClient extends Transport {
  listWorkspaces(params: Params = {}) {
    return this.request('GET', '/v1/workspaces', [], params);
  }
  iterListWorkspaces(params: Params = {}) {
    return this.paginate('GET', '/v1/workspaces', [], params);
  }
  listWorkspaceUsers(id: string, params: Params = {}) {
    return this.request('GET', '/v1/workspaces/:id/users', [id], params);
  }
  iterListWorkspaceUsers(id: string, params: Params = {}) {
    return this.paginate('GET', '/v1/workspaces/:id/users', [id], params);
  }
  getWorkspaceUser(id: string, userId: string, params: Params = {}) {
    return this.request(
      'GET',
      '/v1/workspaces/:id/users/:userId',
      [id, userId],
      params
    );
  }
  readWorkspace(params: Params = {}) {
    return this.request('GET', '/v1/workspace', [], params);
  }
  updateWorkspace(params: Params = {}) {
    return this.request('POST', '/v1/workspace', [], params);
  }
  setWorkspaceProperty(params: Params = {}) {
    return this.request('POST', '/v1/workspace/properties', [], params);
  }
  search(params: Params = {}) {
    return this.request('GET', '/v1/search', [], params);
  }
  iterSearch(params: Params = {}) {
    return this.paginate('GET', '/v1/search', [], params);
  }
  listPages(params: Params = {}) {
    return this.request('GET', '/v1/pages', [], params);
  }
  iterListPages(params: Params = {}) {
    return this.paginate('GET', '/v1/pages', [], params);
  }
  createPage(params: Params = {}) {
    return this.request('POST', '/v1/pages', [], params);
  }
  readPage(id: string, params: Params = {}) {
    return this.request('GET', '/v1/pages/:id', [id], params);
  }
  iterReadPage(id: string, params: Params = {}) {
    return this.paginate('GET', '/v1/pages/:id', [id], params);
  }
  updatePage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id', [id], params);
  }
  listBlocks(id: string, params: Params = {}) {
    return this.request('GET', '/v1/pages/:id/blocks', [id], params);
  }
  iterListBlocks(id: string, params: Params = {}) {
    return this.paginate('GET', '/v1/pages/:id/blocks', [id], params);
  }
  writePage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id/blocks', [id], params);
  }
  readBlock(id: string, blockId: string, params: Params = {}) {
    return this.request(
      'GET',
      '/v1/pages/:id/blocks/:blockId',
      [id, blockId],
      params
    );
  }
  addEmbed(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id/embeds', [id], params);
  }
  movePage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id/move', [id], params);
  }
  trashPage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id/trash', [id], params);
  }
  restorePage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id/restore', [id], params);
  }
  sharePage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id/share', [id], params);
  }
  readSite(params: Params = {}) {
    return this.request('GET', '/v1/site', [], params);
  }
  publishPage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id/publish', [id], params);
  }
  importPages(params: Params = {}) {
    return this.request('POST', '/v1/imports', [], params);
  }
  export(id: string, params: Params = {}) {
    return this.request('GET', '/v1/export/:id', [id], params);
  }
  listSources(params: Params = {}) {
    return this.request('GET', '/v1/sources', [], params);
  }
  iterListSources(params: Params = {}) {
    return this.paginate('GET', '/v1/sources', [], params);
  }
  readSource(id: string, params: Params = {}) {
    return this.request('GET', '/v1/sources/:id', [id], params);
  }
  querySource(id: string, params: Params = {}) {
    return this.request('POST', '/v1/sources/:id/query', [id], params);
  }
  iterQuerySource(id: string, params: Params = {}) {
    return this.paginate('POST', '/v1/sources/:id/query', [id], params);
  }
  readBase(id: string, params: Params = {}) {
    return this.request('GET', '/v1/bases/:id', [id], params);
  }
  updateBase(id: string, params: Params = {}) {
    return this.request('POST', '/v1/bases/:id', [id], params);
  }
  createBase(params: Params = {}) {
    return this.request('POST', '/v1/bases', [], params);
  }
  queryBase(id: string, params: Params = {}) {
    return this.request('POST', '/v1/bases/:id/query', [id], params);
  }
  iterQueryBase(id: string, params: Params = {}) {
    return this.paginate('POST', '/v1/bases/:id/query', [id], params);
  }
  addBaseRows(id: string, params: Params = {}) {
    return this.request('POST', '/v1/bases/:id/rows', [id], params);
  }
  updateBaseRows(id: string, params: Params = {}) {
    return this.request('POST', '/v1/bases/:id/rows/update', [id], params);
  }
  deleteBaseRows(id: string, params: Params = {}) {
    return this.request('POST', '/v1/bases/:id/rows/delete', [id], params);
  }
  setBaseProperty(id: string, params: Params = {}) {
    return this.request('POST', '/v1/bases/:id/properties', [id], params);
  }
  changeBasePropertyType(id: string, params: Params = {}) {
    return this.request('POST', '/v1/bases/:id/properties/type', [id], params);
  }
  setBaseView(id: string, params: Params = {}) {
    return this.request('POST', '/v1/bases/:id/views', [id], params);
  }
  readCanvas(id: string, params: Params = {}) {
    return this.request('GET', '/v1/canvases/:id', [id], params);
  }
  writeCanvas(id: string, params: Params = {}) {
    return this.request('POST', '/v1/canvases/:id/elements', [id], params);
  }
  arrangeCanvas(id: string, params: Params = {}) {
    return this.request('POST', '/v1/canvases/:id/arrange', [id], params);
  }
  readWorkshop(id: string, params: Params = {}) {
    return this.request('GET', '/v1/pages/:id/workshop', [id], params);
  }
  listLibrary(params: Params = {}) {
    return this.request('GET', '/v1/library', [], params);
  }
  iterListLibrary(params: Params = {}) {
    return this.paginate('GET', '/v1/library', [], params);
  }
  uploadToLibrary(params: Params = {}) {
    return this.request('POST', '/v1/library', [], params);
  }
  updateLibraryItems(params: Params = {}) {
    return this.request('POST', '/v1/library/items', [], params);
  }
  duplicateLibraryItems(params: Params = {}) {
    return this.request('POST', '/v1/library/duplicate', [], params);
  }
  replaceLibraryItem(params: Params = {}) {
    return this.request('POST', '/v1/library/replace', [], params);
  }
  deleteLibraryItems(params: Params = {}) {
    return this.request('POST', '/v1/library/delete', [], params);
  }
  listThreads(params: Params = {}) {
    return this.request('GET', '/v1/threads', [], params);
  }
  iterListThreads(params: Params = {}) {
    return this.paginate('GET', '/v1/threads', [], params);
  }
  readThread(id: string, params: Params = {}) {
    return this.request('GET', '/v1/threads/:id/messages', [id], params);
  }
  iterReadThread(id: string, params: Params = {}) {
    return this.paginate('GET', '/v1/threads/:id/messages', [id], params);
  }
  postMessage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/threads/:id/messages', [id], params);
  }
  startDiscussion(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id/discussions', [id], params);
  }
  resolveThread(id: string, params: Params = {}) {
    return this.request('POST', '/v1/threads/:id/resolve', [id], params);
  }
  editMessage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/messages/:id', [id], params);
  }
  deleteMessage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/messages/:id/delete', [id], params);
  }
  listConversations(params: Params = {}) {
    return this.request('GET', '/v1/conversations', [], params);
  }
  iterListConversations(params: Params = {}) {
    return this.paginate('GET', '/v1/conversations', [], params);
  }
  startConversation(params: Params = {}) {
    return this.request('POST', '/v1/conversations', [], params);
  }
  updateConversation(id: string, params: Params = {}) {
    return this.request('POST', '/v1/conversations/:id', [id], params);
  }
  addPageWithGuests(id: string, params: Params = {}) {
    return this.request(
      'POST',
      '/v1/conversations/:id/pages-with-guests',
      [id],
      params
    );
  }
  listNotifications(params: Params = {}) {
    return this.request('GET', '/v1/notifications', [], params);
  }
  iterListNotifications(params: Params = {}) {
    return this.paginate('GET', '/v1/notifications', [], params);
  }
  markNotificationsRead(params: Params = {}) {
    return this.request('POST', '/v1/notifications/read', [], params);
  }
}
