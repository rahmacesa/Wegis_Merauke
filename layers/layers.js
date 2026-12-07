var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_EsriWorldStreetMap_1 = new ol.layer.Tile({
            'title': 'Esri World Street Map',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_InformasiKampung_2 = new ol.format.GeoJSON();
var features_InformasiKampung_2 = format_InformasiKampung_2.readFeatures(json_InformasiKampung_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InformasiKampung_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InformasiKampung_2.addFeatures(features_InformasiKampung_2);
var lyr_InformasiKampung_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InformasiKampung_2, 
                style: style_InformasiKampung_2,
                popuplayertitle: 'Informasi Kampung',
                interactive: true,
                title: '<img src="styles/legend/InformasiKampung_2.png" /> Informasi Kampung'
            });
var format_InformasiDistrik_3 = new ol.format.GeoJSON();
var features_InformasiDistrik_3 = format_InformasiDistrik_3.readFeatures(json_InformasiDistrik_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InformasiDistrik_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InformasiDistrik_3.addFeatures(features_InformasiDistrik_3);
var lyr_InformasiDistrik_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InformasiDistrik_3, 
                style: style_InformasiDistrik_3,
                popuplayertitle: 'Informasi Distrik',
                interactive: true,
    title: 'Informasi Distrik<br />\
    <img src="styles/legend/InformasiDistrik_3_0.png" /> 358 - 1157<br />\
    <img src="styles/legend/InformasiDistrik_3_1.png" /> 1157 - 1787<br />\
    <img src="styles/legend/InformasiDistrik_3_2.png" /> 1787 - 2283<br />\
    <img src="styles/legend/InformasiDistrik_3_3.png" /> 2283 - 2978<br />\
    <img src="styles/legend/InformasiDistrik_3_4.png" /> 2978 - 4285<br />' });
var format_Jalan_2024_4 = new ol.format.GeoJSON();
var features_Jalan_2024_4 = format_Jalan_2024_4.readFeatures(json_Jalan_2024_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_2024_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_2024_4.addFeatures(features_Jalan_2024_4);
var lyr_Jalan_2024_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_2024_4, 
                style: style_Jalan_2024_4,
                popuplayertitle: 'Jalan_2024',
                interactive: true,
                title: '<img src="styles/legend/Jalan_2024_4.png" /> Jalan_2024'
            });

lyr_OSMStandard_0.setVisible(true);lyr_EsriWorldStreetMap_1.setVisible(true);lyr_InformasiKampung_2.setVisible(true);lyr_InformasiDistrik_3.setVisible(true);lyr_Jalan_2024_4.setVisible(false);
var layersList = [lyr_OSMStandard_0,lyr_EsriWorldStreetMap_1,lyr_InformasiKampung_2,lyr_InformasiDistrik_3,lyr_Jalan_2024_4];
lyr_InformasiKampung_2.set('fieldAliases', {'NAMOBJ': 'Kampung', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'Distrik', 'WADMKD': 'WADMKD', 'WADMKK': 'Kabupaten', 'WADMPR': 'Provinsi', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_InformasiDistrik_3.set('fieldAliases', {'WADMKC': 'Distrik', 'LUAS_KM2': 'Luas Wilayah(km2)', });
lyr_Jalan_2024_4.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'ref': 'ref', 'oneway': 'oneway', 'maxspeed': 'maxspeed', 'layer': 'layer', 'bridge': 'bridge', 'tunnel': 'tunnel', });
lyr_InformasiKampung_2.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_InformasiDistrik_3.set('fieldImages', {'WADMKC': 'TextEdit', 'LUAS_KM2': 'TextEdit', });
lyr_Jalan_2024_4.set('fieldImages', {'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'ref': '', 'oneway': '', 'maxspeed': '', 'layer': '', 'bridge': '', 'tunnel': '', });
lyr_InformasiKampung_2.set('fieldLabels', {'NAMOBJ': 'inline label - always visible', 'FCODE': 'hidden field', 'REMARK': 'hidden field', 'METADATA': 'hidden field', 'SRS_ID': 'hidden field', 'KDBBPS': 'hidden field', 'KDCBPS': 'hidden field', 'KDCPUM': 'hidden field', 'KDEBPS': 'hidden field', 'KDEPUM': 'hidden field', 'KDPBPS': 'hidden field', 'KDPKAB': 'hidden field', 'KDPPUM': 'hidden field', 'LUASWH': 'hidden field', 'TIPADM': 'hidden field', 'WADMKC': 'inline label - always visible', 'WADMKD': 'hidden field', 'WADMKK': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WIADKC': 'hidden field', 'WIADKK': 'hidden field', 'WIADPR': 'hidden field', 'WIADKD': 'hidden field', 'UUPP': 'hidden field', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', });
lyr_InformasiDistrik_3.set('fieldLabels', {'WADMKC': 'inline label - visible with data', 'LUAS_KM2': 'inline label - visible with data', });
lyr_Jalan_2024_4.set('fieldLabels', {'osm_id': 'header label - visible with data', 'code': 'no label', 'fclass': 'header label - visible with data', 'name': 'no label', 'ref': 'no label', 'oneway': 'no label', 'maxspeed': 'no label', 'layer': 'no label', 'bridge': 'no label', 'tunnel': 'no label', });
lyr_Jalan_2024_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});