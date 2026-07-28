import { List, default_view } from '@servicenow/sdk/core'

List({
    table: 'x_g_nci_cgb_spt_issue',
    view: default_view,
    columns: [
        'number',
        'active',
        'assigned_to',
        'category',
        'description',
        'due_date',
        'escalation_count',
        'jira_ticket',
        'last_escalated_at',
        'priority',
    ],
})
