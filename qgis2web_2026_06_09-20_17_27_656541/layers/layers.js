var wms_layers = [];


        var lyr_ESRIGraydark_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (dark)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_GoogleTraffic_1 = new ol.layer.Tile({
            'title': 'Google Traffic',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt?lyrs=h@159000000,traffic|seconds_into_week:-1&style=3&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_3 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Bangunan_4 = new ol.format.GeoJSON();
var features_Bangunan_4 = format_Bangunan_4.readFeatures(json_Bangunan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bangunan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bangunan_4.addFeatures(features_Bangunan_4);
var lyr_Bangunan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bangunan_4, 
                style: style_Bangunan_4,
                popuplayertitle: 'Bangunan',
                interactive: true,
                title: '<img src="styles/legend/Bangunan_4.png" /> Bangunan'
            });
var format_BatasKelurahanTembalang_5 = new ol.format.GeoJSON();
var features_BatasKelurahanTembalang_5 = format_BatasKelurahanTembalang_5.readFeatures(json_BatasKelurahanTembalang_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKelurahanTembalang_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKelurahanTembalang_5.addFeatures(features_BatasKelurahanTembalang_5);
var lyr_BatasKelurahanTembalang_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKelurahanTembalang_5, 
                style: style_BatasKelurahanTembalang_5,
                popuplayertitle: 'Batas Kelurahan Tembalang',
                interactive: true,
                title: '<img src="styles/legend/BatasKelurahanTembalang_5.png" /> Batas Kelurahan Tembalang'
            });
var format_BengkelRating_6 = new ol.format.GeoJSON();
var features_BengkelRating_6 = format_BengkelRating_6.readFeatures(json_BengkelRating_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BengkelRating_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BengkelRating_6.addFeatures(features_BengkelRating_6);
var lyr_BengkelRating_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BengkelRating_6, 
                style: style_BengkelRating_6,
                popuplayertitle: 'Bengkel (Rating)',
                interactive: true,
    title: 'Bengkel (Rating)<br />\
    <img src="styles/legend/BengkelRating_6_0.png" /> 2,3<br />\
    <img src="styles/legend/BengkelRating_6_1.png" /> 3,5<br />\
    <img src="styles/legend/BengkelRating_6_2.png" /> 4,2<br />\
    <img src="styles/legend/BengkelRating_6_3.png" /> 4,5<br />\
    <img src="styles/legend/BengkelRating_6_4.png" /> 4,6<br />\
    <img src="styles/legend/BengkelRating_6_5.png" /> 4,7<br />\
    <img src="styles/legend/BengkelRating_6_6.png" /> 4,9<br />\
    <img src="styles/legend/BengkelRating_6_7.png" /> 5,0<br />' });

lyr_ESRIGraydark_0.setVisible(true);lyr_GoogleTraffic_1.setVisible(true);lyr_GoogleSatellite_2.setVisible(true);lyr_OpenStreetMap_3.setVisible(true);lyr_Bangunan_4.setVisible(true);lyr_BatasKelurahanTembalang_5.setVisible(true);lyr_BengkelRating_6.setVisible(true);
var layersList = [lyr_ESRIGraydark_0,lyr_GoogleTraffic_1,lyr_GoogleSatellite_2,lyr_OpenStreetMap_3,lyr_Bangunan_4,lyr_BatasKelurahanTembalang_5,lyr_BengkelRating_6];
lyr_Bangunan_4.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'name': 'name', 'capacity_1': 'capacity_1', 'building_l': 'building_l', 'addr_full': 'addr_full', 'Waktu B-T': 'Waktu B-T', });
lyr_BatasKelurahanTembalang_5.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', });
lyr_BengkelRating_6.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'Nama': 'Nama', 'Kap. Mobil': 'Kap. Mobil', 'Kap. Motor': 'Kap. Motor', 'Jalan': 'Jalan', 'Waktu B-T': 'Waktu B-T', 'Hari Buka': 'Hari Buka', 'Nomor Tele': 'Nomor Tele', 'Rating': 'Rating', });
lyr_Bangunan_4.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'building': 'TextEdit', 'name': 'TextEdit', 'capacity_1': 'TextEdit', 'building_l': 'TextEdit', 'addr_full': 'TextEdit', 'Waktu B-T': 'TextEdit', });
lyr_BatasKelurahanTembalang_5.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', });
lyr_BengkelRating_6.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'building': 'TextEdit', 'Nama': 'TextEdit', 'Kap. Mobil': 'TextEdit', 'Kap. Motor': 'TextEdit', 'Jalan': 'TextEdit', 'Waktu B-T': 'TextEdit', 'Hari Buka': 'TextEdit', 'Nomor Tele': 'TextEdit', 'Rating': 'TextEdit', });
lyr_Bangunan_4.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', 'name': 'no label', 'capacity_1': 'no label', 'building_l': 'no label', 'addr_full': 'no label', 'Waktu B-T': 'no label', });
lyr_BatasKelurahanTembalang_5.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', });
lyr_BengkelRating_6.set('fieldLabels', {'full_id': 'inline label - visible with data', 'osm_id': 'inline label - visible with data', 'osm_type': 'inline label - visible with data', 'building': 'header label - visible with data', 'Nama': 'header label - visible with data', 'Kap. Mobil': 'header label - visible with data', 'Kap. Motor': 'header label - visible with data', 'Jalan': 'header label - visible with data', 'Waktu B-T': 'header label - visible with data', 'Hari Buka': 'header label - visible with data', 'Nomor Tele': 'header label - visible with data', 'Rating': 'header label - visible with data', });
lyr_BengkelRating_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});