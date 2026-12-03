var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleTerrain_1 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });
var format_pontoscidades_2 = new ol.format.GeoJSON();
var features_pontoscidades_2 = format_pontoscidades_2.readFeatures(json_pontoscidades_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pontoscidades_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pontoscidades_2.addFeatures(features_pontoscidades_2);
var lyr_pontoscidades_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pontoscidades_2, 
                style: style_pontoscidades_2,
                popuplayertitle: 'pontoscidades',
                interactive: true,
                title: '<img src="styles/legend/pontoscidades_2.png" /> pontoscidades'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_GoogleTerrain_1.setVisible(true);lyr_pontoscidades_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_GoogleTerrain_1,lyr_pontoscidades_2];
lyr_pontoscidades_2.set('fieldAliases', {'id': 'id', 'cidades': 'cidades', });
lyr_pontoscidades_2.set('fieldImages', {'id': 'TextEdit', 'cidades': 'TextEdit', });
lyr_pontoscidades_2.set('fieldLabels', {'id': 'header label - visible with data', 'cidades': 'header label - visible with data', });
lyr_pontoscidades_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});