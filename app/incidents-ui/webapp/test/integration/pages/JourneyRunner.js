sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"registroincidencias/ui/incidentsui/test/integration/pages/IncidentsList",
	"registroincidencias/ui/incidentsui/test/integration/pages/IncidentsObjectPage"
], function (JourneyRunner, IncidentsList, IncidentsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('registroincidencias/ui/incidentsui') + '/test/flp.html#app-preview',
        pages: {
			onTheIncidentsList: IncidentsList,
			onTheIncidentsObjectPage: IncidentsObjectPage
        },
        async: true
    });

    return runner;
});

