var wms_layers = [];


        var lyr_Gugel_0 = new ol.layer.Tile({
            'title': 'Gugel',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_bngktmolo2_1 = new ol.format.GeoJSON();
var features_bngktmolo2_1 = format_bngktmolo2_1.readFeatures(json_bngktmolo2_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bngktmolo2_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bngktmolo2_1.addFeatures(features_bngktmolo2_1);
var lyr_bngktmolo2_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bngktmolo2_1, 
                style: style_bngktmolo2_1,
                popuplayertitle: 'bngktmolo2',
                interactive: true,
                title: '<img src="styles/legend/bngktmolo2_1.png" /> bngktmolo2'
            });

lyr_Gugel_0.setVisible(true);lyr_bngktmolo2_1.setVisible(true);
var layersList = [lyr_Gugel_0,lyr_bngktmolo2_1];
lyr_bngktmolo2_1.set('fieldAliases', {'CENTER': 'CENTER', 'LAYER': 'LAYER', 'STRING': 'STRING', 'ID': 'ID', 'AREA': 'AREA', 'PERIMETER': 'PERIMETER', 'LINKS_QTY': 'LINKS_QTY', 'ID1': 'ID1', 'START_NODE': 'START_NODE', 'END_NODE': 'END_NODE', 'LEFT_POLYG': 'LEFT_POLYG', 'RIGHT_POLY': 'RIGHT_POLY', 'DIRECTION': 'DIRECTION', 'DIRECT_RES': 'DIRECT_RES', 'REVERSE_RE': 'REVERSE_RE', 'ID2': 'ID2', 'RESISTANCE': 'RESISTANCE', });
lyr_bngktmolo2_1.set('fieldImages', {'CENTER': '', 'LAYER': '', 'STRING': '', 'ID': '', 'AREA': '', 'PERIMETER': '', 'LINKS_QTY': '', 'ID1': '', 'START_NODE': '', 'END_NODE': '', 'LEFT_POLYG': '', 'RIGHT_POLY': '', 'DIRECTION': '', 'DIRECT_RES': '', 'REVERSE_RE': '', 'ID2': '', 'RESISTANCE': '', });
lyr_bngktmolo2_1.set('fieldLabels', {'CENTER': 'no label', 'LAYER': 'no label', 'STRING': 'no label', 'ID': 'no label', 'AREA': 'no label', 'PERIMETER': 'no label', 'LINKS_QTY': 'no label', 'ID1': 'no label', 'START_NODE': 'no label', 'END_NODE': 'no label', 'LEFT_POLYG': 'no label', 'RIGHT_POLY': 'no label', 'DIRECTION': 'no label', 'DIRECT_RES': 'no label', 'REVERSE_RE': 'no label', 'ID2': 'no label', 'RESISTANCE': 'no label', });
lyr_bngktmolo2_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});