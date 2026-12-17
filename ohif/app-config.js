// The public OHIF and PACS hosts share a domain. Keep the Docker Desktop port for local use.
const pacsOrigin = location.protocol === 'https:' && location.hostname.startsWith('ohif.')
  ? `https://pacs.${location.hostname.slice('ohif.'.length)}`
  : 'http://localhost:8090';
const archive = pacsOrigin + '/dcm4chee-arc/aets/DCM4CHEE';

window.config = {
  routerBasename: '/',
  showStudyList: true,
  extensions: [],
  modes: [],
  dataSources: [
    {
      namespace: '@ohif/extension-default.dataSourcesModule.dicomweb',
      sourceName: 'dicomweb',
      configuration: {
        friendlyName: 'PACS Central Kibalion',
        name: 'DCM4CHEE',
        qidoRoot: archive + '/rs',
        wadoRoot: archive + '/rs',
        wadoUriRoot: archive + '/wado',
        qidoSupportsIncludeField: true,
        imageRendering: 'wadors',
        thumbnailRendering: 'wadors',
        enableStudyLazyLoad: true
      }
    }
  ],
  defaultDataSourceName: 'dicomweb'
};

