from odoo import models, fields

class SaleOrder(models.Model):
    _inherit = 'sale.order'

    promised_delivery_date = fields.Date(
        string="Promised Delivery Date"
    )

