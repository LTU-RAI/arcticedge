{
    'name': 'Timeline Dashboard',
    'version': '1.0',
    'depends': ['sale', 'stock', 'web'],
    'data': [
        'views/dashboard_view.xml',
    ],
    'assets': {
        'web.assets_backend': [
            'timeline_dashboard/static/src/js/dashboard.js',
            'timeline_dashboard/static/src/xml/dashboard.xml',
            'timeline_dashboard/static/src/css/dashboard.css',
        ],
    },
    'installable': True,
}
