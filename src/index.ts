// Generated from Labre REST v1.
import { Transport, type Params } from './transport.js';
export { LabreError, type Options, type Params } from './transport.js';
export class LabreClient extends Transport {
  search(params: Params = {}) {
    return this.request('GET', '/v1/search', undefined, params);
  }
  iterSearch(params: Params = {}) {
    return this.paginate('GET', '/v1/search', undefined, params);
  }
  listPages(params: Params = {}) {
    return this.request('GET', '/v1/pages', undefined, params);
  }
  iterListPages(params: Params = {}) {
    return this.paginate('GET', '/v1/pages', undefined, params);
  }
  trashPage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id/trash', id, params);
  }
  updatePage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id', id, params);
  }
  restorePage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id/restore', id, params);
  }
  movePage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id/move', id, params);
  }
  sharePage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id/share', id, params);
  }
  publishPage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id/publish', id, params);
  }
  readSite(params: Params = {}) {
    return this.request('GET', '/v1/site', undefined, params);
  }
  createPage(params: Params = {}) {
    return this.request('POST', '/v1/pages', undefined, params);
  }
  readPage(id: string, params: Params = {}) {
    return this.request('GET', '/v1/pages/:id', id, params);
  }
  iterReadPage(id: string, params: Params = {}) {
    return this.paginate('GET', '/v1/pages/:id', id, params);
  }
  writePage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id/blocks', id, params);
  }
  readCanvas(id: string, params: Params = {}) {
    return this.request('GET', '/v1/canvases/:id', id, params);
  }
  writeCanvas(id: string, params: Params = {}) {
    return this.request('POST', '/v1/canvases/:id/elements', id, params);
  }
  arrangeCanvas(id: string, params: Params = {}) {
    return this.request('POST', '/v1/canvases/:id/arrange', id, params);
  }
  readWorkshop(id: string, params: Params = {}) {
    return this.request('GET', '/v1/pages/:id/workshop', id, params);
  }
  addEmbed(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id/embeds', id, params);
  }
  queryBase(id: string, params: Params = {}) {
    return this.request('POST', '/v1/bases/:id/query', id, params);
  }
  iterQueryBase(id: string, params: Params = {}) {
    return this.paginate('POST', '/v1/bases/:id/query', id, params);
  }
  listThreads(params: Params = {}) {
    return this.request('GET', '/v1/threads', undefined, params);
  }
  iterListThreads(params: Params = {}) {
    return this.paginate('GET', '/v1/threads', undefined, params);
  }
  readThread(id: string, params: Params = {}) {
    return this.request('GET', '/v1/threads/:id/messages', id, params);
  }
  iterReadThread(id: string, params: Params = {}) {
    return this.paginate('GET', '/v1/threads/:id/messages', id, params);
  }
  postMessage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/threads/:id/messages', id, params);
  }
  startDiscussion(id: string, params: Params = {}) {
    return this.request('POST', '/v1/pages/:id/discussions', id, params);
  }
  resolveThread(id: string, params: Params = {}) {
    return this.request('POST', '/v1/threads/:id/resolve', id, params);
  }
  editMessage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/messages/:id', id, params);
  }
  deleteMessage(id: string, params: Params = {}) {
    return this.request('POST', '/v1/messages/:id/delete', id, params);
  }
  listWorkspaces(params: Params = {}) {
    return this.request('GET', '/v1/workspaces', undefined, params);
  }
  readWorkspace(params: Params = {}) {
    return this.request('GET', '/v1/workspace', undefined, params);
  }
  updateWorkspace(params: Params = {}) {
    return this.request('POST', '/v1/workspace', undefined, params);
  }
  setWorkspaceProperty(params: Params = {}) {
    return this.request('POST', '/v1/workspace/properties', undefined, params);
  }
  listLibrary(params: Params = {}) {
    return this.request('GET', '/v1/library', undefined, params);
  }
  iterListLibrary(params: Params = {}) {
    return this.paginate('GET', '/v1/library', undefined, params);
  }
  uploadToLibrary(params: Params = {}) {
    return this.request('POST', '/v1/library', undefined, params);
  }
  updateLibraryItems(params: Params = {}) {
    return this.request('POST', '/v1/library/items', undefined, params);
  }
  duplicateLibraryItems(params: Params = {}) {
    return this.request('POST', '/v1/library/duplicate', undefined, params);
  }
  deleteLibraryItems(params: Params = {}) {
    return this.request('POST', '/v1/library/delete', undefined, params);
  }
  replaceLibraryItem(params: Params = {}) {
    return this.request('POST', '/v1/library/replace', undefined, params);
  }
  listConversations(params: Params = {}) {
    return this.request('GET', '/v1/conversations', undefined, params);
  }
  iterListConversations(params: Params = {}) {
    return this.paginate('GET', '/v1/conversations', undefined, params);
  }
  startConversation(params: Params = {}) {
    return this.request('POST', '/v1/conversations', undefined, params);
  }
  updateConversation(id: string, params: Params = {}) {
    return this.request('POST', '/v1/conversations/:id', id, params);
  }
  addPageWithGuests(id: string, params: Params = {}) {
    return this.request(
      'POST',
      '/v1/conversations/:id/pages-with-guests',
      id,
      params
    );
  }
  listNotifications(params: Params = {}) {
    return this.request('GET', '/v1/notifications', undefined, params);
  }
  markNotificationsRead(params: Params = {}) {
    return this.request('POST', '/v1/notifications/read', undefined, params);
  }
  readBase(id: string, params: Params = {}) {
    return this.request('GET', '/v1/bases/:id', id, params);
  }
  createBase(params: Params = {}) {
    return this.request('POST', '/v1/bases', undefined, params);
  }
  addBaseRows(id: string, params: Params = {}) {
    return this.request('POST', '/v1/bases/:id/rows', id, params);
  }
  updateBaseRows(id: string, params: Params = {}) {
    return this.request('POST', '/v1/bases/:id/rows/update', id, params);
  }
  setBaseProperty(id: string, params: Params = {}) {
    return this.request('POST', '/v1/bases/:id/properties', id, params);
  }
  setBaseView(id: string, params: Params = {}) {
    return this.request('POST', '/v1/bases/:id/views', id, params);
  }
  changeBasePropertyType(id: string, params: Params = {}) {
    return this.request('POST', '/v1/bases/:id/properties/type', id, params);
  }
  deleteBaseRows(id: string, params: Params = {}) {
    return this.request('POST', '/v1/bases/:id/rows/delete', id, params);
  }
  updateBase(id: string, params: Params = {}) {
    return this.request('POST', '/v1/bases/:id', id, params);
  }
  listSources(params: Params = {}) {
    return this.request('GET', '/v1/sources', undefined, params);
  }
  iterListSources(params: Params = {}) {
    return this.paginate('GET', '/v1/sources', undefined, params);
  }
  export(id: string, params: Params = {}) {
    return this.request('GET', '/v1/export/:id', id, params);
  }
  importPages(params: Params = {}) {
    return this.request('POST', '/v1/imports', undefined, params);
  }
}
