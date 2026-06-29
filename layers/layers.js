var wms_layers = [];

var format_peta_joinedSHP_0 = new ol.format.GeoJSON();
var features_peta_joinedSHP_0 = format_peta_joinedSHP_0.readFeatures(json_peta_joinedSHP_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_peta_joinedSHP_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_peta_joinedSHP_0.addFeatures(features_peta_joinedSHP_0);
var lyr_peta_joinedSHP_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_peta_joinedSHP_0, 
                style: style_peta_joinedSHP_0,
                popuplayertitle: 'peta_joined SHP',
                interactive: true,
    title: 'peta_joined SHP<br />\
    <img src="styles/legend/peta_joinedSHP_0_0.png" /> 1 - 5<br />\
    <img src="styles/legend/peta_joinedSHP_0_1.png" /> 5 - 9<br />\
    <img src="styles/legend/peta_joinedSHP_0_2.png" /> 9 - 13<br />\
    <img src="styles/legend/peta_joinedSHP_0_3.png" /> 13 - 17<br />' });

lyr_peta_joinedSHP_0.setVisible(true);
var layersList = [lyr_peta_joinedSHP_0];
lyr_peta_joinedSHP_0.set('fieldAliases', {'ogc_fid': 'ogc_fid', 'wadmkc': 'wadmkc', 'renang': 'renang', 'objectid': 'objectid', 'fcode': 'fcode', 'namobj': 'namobj', 'metadata': 'metadata', 'srs_id': 'srs_id', 'remark': 'remark', 'VDG 11--_K': 'VDG 11--_K', 'VDG 11--_J': 'VDG 11--_J', 'VDG 11--_f': 'VDG 11--_f', 'VDG 11--_1': 'VDG 11--_1', 'VDG 11--_2': 'VDG 11--_2', });
lyr_peta_joinedSHP_0.set('fieldImages', {'ogc_fid': 'Range', 'wadmkc': 'TextEdit', 'renang': 'TextEdit', 'objectid': 'TextEdit', 'fcode': 'TextEdit', 'namobj': 'TextEdit', 'metadata': 'TextEdit', 'srs_id': 'TextEdit', 'remark': 'TextEdit', 'VDG 11--_K': 'TextEdit', 'VDG 11--_J': 'TextEdit', 'VDG 11--_f': 'TextEdit', 'VDG 11--_1': 'TextEdit', 'VDG 11--_2': 'TextEdit', });
lyr_peta_joinedSHP_0.set('fieldLabels', {'ogc_fid': 'no label', 'wadmkc': 'no label', 'renang': 'no label', 'objectid': 'no label', 'fcode': 'no label', 'namobj': 'no label', 'metadata': 'no label', 'srs_id': 'no label', 'remark': 'no label', 'VDG 11--_K': 'no label', 'VDG 11--_J': 'no label', 'VDG 11--_f': 'no label', 'VDG 11--_1': 'no label', 'VDG 11--_2': 'no label', });
lyr_peta_joinedSHP_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});