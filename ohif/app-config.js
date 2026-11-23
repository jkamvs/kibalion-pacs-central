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
        qidoRoot: 'http://localhost:8090/dcm4chee-arc/aets/DCM4CHEE/rs',
        wadoRoot: 'http://localhost:8090/dcm4chee-arc/aets/DCM4CHEE/rs',
        wadoUriRoot: 'http://localhost:8090/dcm4chee-arc/aets/DCM4CHEE/wado',
        qidoSupportsIncludeField: true,
        imageRendering: 'wadors',
        thumbnailRendering: 'wadors',
        enableStudyLazyLoad: true
      }
    }
  ],
  defaultDataSourceName: 'dicomweb'
};

