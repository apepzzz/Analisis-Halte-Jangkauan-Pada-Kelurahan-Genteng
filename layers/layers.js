var wms_layers = [];

var format_kecamatan_genteng_ar_0 = new ol.format.GeoJSON();
var features_kecamatan_genteng_ar_0 = format_kecamatan_genteng_ar_0.readFeatures(json_kecamatan_genteng_ar_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kecamatan_genteng_ar_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kecamatan_genteng_ar_0.addFeatures(features_kecamatan_genteng_ar_0);
var lyr_kecamatan_genteng_ar_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kecamatan_genteng_ar_0, 
                style: style_kecamatan_genteng_ar_0,
                popuplayertitle: 'kecamatan_genteng_ar',
                interactive: true,
                title: '<img src="styles/legend/kecamatan_genteng_ar_0.png" /> kecamatan_genteng_ar'
            });

        var lyr_Positron_1 = new ol.layer.Tile({
            'title': 'Positron',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_KelurahanPadaKecamatanGenteng_2 = new ol.format.GeoJSON();
var features_KelurahanPadaKecamatanGenteng_2 = format_KelurahanPadaKecamatanGenteng_2.readFeatures(json_KelurahanPadaKecamatanGenteng_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KelurahanPadaKecamatanGenteng_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KelurahanPadaKecamatanGenteng_2.addFeatures(features_KelurahanPadaKecamatanGenteng_2);
var lyr_KelurahanPadaKecamatanGenteng_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KelurahanPadaKecamatanGenteng_2, 
                style: style_KelurahanPadaKecamatanGenteng_2,
                popuplayertitle: 'Kelurahan Pada Kecamatan Genteng',
                interactive: true,
                title: '<img src="styles/legend/KelurahanPadaKecamatanGenteng_2.png" /> Kelurahan Pada Kecamatan Genteng'
            });
var format_HalteTerjangkau_3 = new ol.format.GeoJSON();
var features_HalteTerjangkau_3 = format_HalteTerjangkau_3.readFeatures(json_HalteTerjangkau_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HalteTerjangkau_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HalteTerjangkau_3.addFeatures(features_HalteTerjangkau_3);
var lyr_HalteTerjangkau_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HalteTerjangkau_3, 
                style: style_HalteTerjangkau_3,
                popuplayertitle: 'Halte Terjangkau',
                interactive: true,
                title: '<img src="styles/legend/HalteTerjangkau_3.png" /> Halte Terjangkau'
            });
var format_JaringanTransportasi_4 = new ol.format.GeoJSON();
var features_JaringanTransportasi_4 = format_JaringanTransportasi_4.readFeatures(json_JaringanTransportasi_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JaringanTransportasi_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JaringanTransportasi_4.addFeatures(features_JaringanTransportasi_4);
var lyr_JaringanTransportasi_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JaringanTransportasi_4, 
                style: style_JaringanTransportasi_4,
                popuplayertitle: 'Jaringan Transportasi',
                interactive: false,
                title: '<img src="styles/legend/JaringanTransportasi_4.png" /> Jaringan Transportasi'
            });
var format_HalteKecamatanGenteng_5 = new ol.format.GeoJSON();
var features_HalteKecamatanGenteng_5 = format_HalteKecamatanGenteng_5.readFeatures(json_HalteKecamatanGenteng_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HalteKecamatanGenteng_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HalteKecamatanGenteng_5.addFeatures(features_HalteKecamatanGenteng_5);
var lyr_HalteKecamatanGenteng_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HalteKecamatanGenteng_5, 
                style: style_HalteKecamatanGenteng_5,
                popuplayertitle: 'Halte Kecamatan Genteng',
                interactive: true,
                title: '<img src="styles/legend/HalteKecamatanGenteng_5.png" /> Halte Kecamatan Genteng'
            });

lyr_kecamatan_genteng_ar_0.setVisible(true);lyr_Positron_1.setVisible(true);lyr_KelurahanPadaKecamatanGenteng_2.setVisible(true);lyr_HalteTerjangkau_3.setVisible(true);lyr_JaringanTransportasi_4.setVisible(true);lyr_HalteKecamatanGenteng_5.setVisible(true);
var layersList = [lyr_kecamatan_genteng_ar_0,lyr_Positron_1,lyr_KelurahanPadaKecamatanGenteng_2,lyr_HalteTerjangkau_3,lyr_JaringanTransportasi_4,lyr_HalteKecamatanGenteng_5];
lyr_kecamatan_genteng_ar_0.set('fieldAliases', {'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', });
lyr_KelurahanPadaKecamatanGenteng_2.set('fieldAliases', {'Kelurahan': 'Kelurahan', 'Luas m2': 'Luas m2', });
lyr_HalteTerjangkau_3.set('fieldAliases', {'Kelurahan': 'Kelurahan', 'Luas m2': 'Luas m2', 'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'type': 'type', 'start': 'start', 'Luas terja': 'Luas terja', });
lyr_JaringanTransportasi_4.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'bridge': 'bridge', 'tunnel': 'tunnel', 'width': 'width', 'highway': 'highway', 'surface': 'surface', 'railway': 'railway', 'layer': 'layer', 'oneway': 'oneway', 'name': 'name', 'smoothness': 'smoothness', });
lyr_HalteKecamatanGenteng_5.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'Foto': 'Foto', });
lyr_kecamatan_genteng_ar_0.set('fieldImages', {'full_id': '', 'Kecamatan': '', 'Kelurahan': '', });
lyr_KelurahanPadaKecamatanGenteng_2.set('fieldImages', {'Kelurahan': 'TextEdit', 'Luas m2': 'TextEdit', });
lyr_HalteTerjangkau_3.set('fieldImages', {'Kelurahan': 'TextEdit', 'Luas m2': 'TextEdit', 'Nama_Halte': 'TextEdit', 'Keterangan': 'TextEdit', 'Sumber': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', 'Luas terja': 'TextEdit', });
lyr_JaringanTransportasi_4.set('fieldImages', {'fid': 'TextEdit', 'osm_id': 'TextEdit', 'bridge': 'TextEdit', 'tunnel': 'TextEdit', 'width': 'TextEdit', 'highway': 'TextEdit', 'surface': 'TextEdit', 'railway': 'TextEdit', 'layer': 'TextEdit', 'oneway': 'TextEdit', 'name': 'TextEdit', 'smoothness': 'TextEdit', });
lyr_HalteKecamatanGenteng_5.set('fieldImages', {'Nama_Halte': 'TextEdit', 'Keterangan': 'TextEdit', 'Sumber': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_kecamatan_genteng_ar_0.set('fieldLabels', {'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', });
lyr_KelurahanPadaKecamatanGenteng_2.set('fieldLabels', {'Kelurahan': 'inline label - visible with data', 'Luas m2': 'inline label - visible with data', });
lyr_HalteTerjangkau_3.set('fieldLabels', {'Kelurahan': 'header label - visible with data', 'Luas m2': 'no label', 'Nama_Halte': 'no label', 'Keterangan': 'no label', 'Sumber': 'no label', 'type': 'no label', 'start': 'no label', 'Luas terja': 'no label', });
lyr_JaringanTransportasi_4.set('fieldLabels', {'fid': 'header label - visible with data', 'osm_id': 'no label', 'bridge': 'no label', 'tunnel': 'no label', 'width': 'no label', 'highway': 'no label', 'surface': 'no label', 'railway': 'no label', 'layer': 'no label', 'oneway': 'no label', 'name': 'no label', 'smoothness': 'no label', });
lyr_HalteKecamatanGenteng_5.set('fieldLabels', {'Nama_Halte': 'inline label - visible with data', 'Keterangan': 'no label', 'Sumber': 'inline label - always visible', 'Foto': 'inline label - always visible', });
lyr_HalteKecamatanGenteng_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});