odoo.define('timeline_dashboard.dashboard', function (require) {
    "use strict";

    const AbstractAction = require('web.AbstractAction');
    const core = require('web.core');
    const rpc = require('web.rpc');

    const TimelineDashboard = AbstractAction.extend({
        template: 'TimelineDashboard',

        events: {
            'click #search_btn': '_onSearch',
        },

        _onSearch: function () {
            console.log("Search clicked");
            let orderName = this.$('#order_input').val();

            rpc.query({
                route: '/timeline_dashboard/get_data',
                params: { order_name: orderName }
            }).then(data => {
                this._renderFlow(data);
            });
        },

        _renderFlow: function (data) {
            if (data.error) {
                this.$('#result').html(`<p>${data.error}</p>`);
                return;
            }

            function formatDate(dateStr) {
                return dateStr ? dateStr.split(' ')[0] : '-';
            }

            let lateness = '-';
            let latenessClass = '';

            if (data.promised_delivery_date && data.dispatch_date) {
                let promised = new Date(data.promised_delivery_date.replace(' ', 'T'));
                let dispatched = new Date(data.dispatch_date.replace(' ', 'T'));

                let diffDays = Math.floor((dispatched - promised) / (1000 * 60 * 60 * 24));

                if (diffDays > 0) {
                    lateness = diffDays + " days late";
                    latenessClass = "red";
                } else if (diffDays < 0) {
                    lateness = Math.abs(diffDays) + " days early";
                    latenessClass = "green";
                } else {
                    lateness = "On time";
                    latenessClass = "blue";
                }
            }

            let html = `
    <div class="timeline-container">

        <!-- Top Highlight -->
        <div class="highlight-box">
            Expected Delivery Date by NKCC: 
            <b>${formatDate(data.expected_delivery_date)}</b>
        </div>

        <!-- Flow Timeline -->
        <div class="timeline-flow">

            <div class="timeline-box placed">
                <br/>
                Order Placed<br/>
                <b>${formatDate(data.quotation_date)}</b>
            </div>

            <div class="arrow">→</div>

            <div class="timeline-box confirmed">
                <br/>
                Order Confirmed<br/>
                <b>${formatDate(data.confirmation_date)}</b>
            </div>

            <div class="arrow">→</div>

            <div class="timeline-box dispatched">
                <br/>
                Promised by LTU<br/>
                <b>${formatDate(data.promised_delivery_date)}</b>
            </div>

            <div class="arrow">→</div>

            <div class="timeline-box delivered">
                <br/>
                Dispatched<br/>
                <b>${formatDate(data.dispatch_date)}</b>
            </div>

        </div>

        <!-- Lateness -->
        <div class="lateness-box ${latenessClass}">
            Lateness: <b>${lateness}</b>
        </div>

    </div>
`;

            this.$('#result').html(html);
        }
    });

    core.action_registry.add('timeline_dashboard', TimelineDashboard);
    return TimelineDashboard;
});
