import { GlideDateTime, gs } from '@servicenow/glide'

const targetHoursByPriority = {
    1: 4,
    2: 8,
    3: 24,
    4: 72,
}

export function prepareIssue(current, previous) {
    const isNew = current.isNewRecord()
    const state = current.getValue('state') || 'new'
    const priority = current.getValue('priority') || '3'

    current.setValue('state', state)
    current.setValue('priority', priority)
    current.setValue('active', state !== 'resolved' && state !== 'closed')

    if (isNew && !current.getValue('escalation_count')) {
        current.setValue('escalation_count', 0)
    }

    const priorityChanged = !isNew && previous && priority !== previous.getValue('priority')
    if (!current.getValue('due_date') || priorityChanged) {
        const dueDate = new GlideDateTime()
        dueDate.addSeconds(targetHoursByPriority[priority] * 60 * 60)
        current.setValue('due_date', dueDate.getValue())
    }

    if ((state === 'resolved' || state === 'closed') && !current.getValue('resolution_notes')) {
        gs.addErrorMessage('Resolution notes are required before an issue can be resolved or closed.')
        current.setAbortAction(true)
    }

}

export function logIssueChange(current, previous) {
    gs.info(
        '[CGB Support] ' +
            current.getValue('number') +
            ' changed: state ' +
            previous.getValue('state') +
            ' -> ' +
            current.getValue('state') +
            ', priority ' +
            previous.getValue('priority') +
            ' -> ' +
            current.getValue('priority')
    )
}

export function notifyWatchers(current) {
    const watcherEmails = current.getValue('watchers')
    if (watcherEmails) {
        gs.info('cgb-support BR notification')
        gs.eventQueue(
            'x_g_nci_cgb_spt.issue.updated',
            current,
            watcherEmails,
            current.getValue('number')
        )
    }
}
