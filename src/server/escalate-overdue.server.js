(function escalateOverdueIssues() {
    var now = new GlideDateTime()
    var previousEscalationThreshold = new GlideDateTime()
    previousEscalationThreshold.addSeconds(-24 * 60 * 60)

    var issue = new GlideRecord('x_g_nci_cgb_spt_issue')
    issue.addQuery('active', true)
    issue.addNotNullQuery('due_date')
    issue.addQuery('due_date', '<', now.getValue())
    issue.addEncodedQuery(
        'last_escalated_atISEMPTY^ORlast_escalated_at<' + previousEscalationThreshold.getValue()
    )
    issue.query()

    var escalated = 0
    while (issue.next()) {
        var count = parseInt(issue.getValue('escalation_count'), 10) || 0
        var priority = parseInt(issue.getValue('priority'), 10) || 4

        issue.setValue('escalation_count', count + 1)
        issue.setValue('last_escalated_at', now.getValue())
        if (priority > 2) {
            issue.setValue('priority', '2')
        }
        issue.update()
        escalated++
    }

    gs.info('[CGB Support] Escalated ' + escalated + ' overdue issue(s).')
})()
