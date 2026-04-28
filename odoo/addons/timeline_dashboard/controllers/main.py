from odoo import http
from odoo.http import request

class TimelineDashboardController(http.Controller):

    @http.route('/timeline_dashboard/get_data', type='json', auth='user')
    def get_order_flow(self, order_name):
    
        order = request.env['sale.order'].sudo().search(
            [('name', '=', order_name)],
            limit=1
        )

        if not order:
            return {'error': 'Order not found'}

        # Get picking (delivery)
        picking = request.env['stock.picking'].sudo().search(
            [('sale_id', '=', order.id), ('state', '=', 'done')],
            limit=1
        )

        return {
            'order_name': order.name,
            'quotation_date': order.date_order,
            'confirmation_date': order.date_order,
            'promised_delivery_date': order.promised_delivery_date,
            'expected_delivery_date': order.commitment_date,
            'dispatch_date': picking.date_done if picking else None
        }
