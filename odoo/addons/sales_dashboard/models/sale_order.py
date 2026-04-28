from odoo import models, fields, api

class SaleOrder(models.Model):
    _inherit = 'sale.order'

    shipping_time_days = fields.Float(
        string='Shipping Time (Days)',
        compute='_compute_shipping_time',
        store=True
    )

    @api.depends('date_order', 'effective_date')
    def _compute_shipping_time(self):
        """Compute average shipping time as difference between date_order and effective_date"""
        for order in self:
            if order.effective_date and order.date_order:
                delta = order.effective_date - order.date_order
                order.shipping_time_days = round(delta.total_seconds() / 86400, 2)  # in days
            else:
                order.shipping_time_days = 0.0
