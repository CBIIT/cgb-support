import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

const issueTableName = 'x_g_nci_cgb_spt_issue'

export const verifyWatcherNotificationOnIssueUpdate = Test(
    {
        $id: Now.ID['cgb-issue-watchers-notification-atf'],
        name: 'CGB Issue - Notify watchers on update',
        description:
            'Verifies that updating a CGB Issue generates the watcher email notification.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        const watcher = atf.server.createUser({
            $id: Now.ID['cgb-atf-create-watcher-user'],
            firstName: 'CGB ATF',
            lastName: 'Watcher',
            fieldValues: {
                active: true,
                email: 'cgb.atf.watcher@example.com',
                notification: 2,
            },
            groups: [],
            roles: [],
            impersonate: false,
        })

        const issue = atf.server.recordInsert({
            $id: Now.ID['cgb-atf-insert-watched-issue'],
            table: issueTableName,
            fieldValues: {
                short_description: 'ATF watcher notification update test',
                description: 'Created by ATF to verify watcher notification generation.',
                watchers: watcher.user,
                category: 'other',
                priority: '3',
                state: 'new',
                active: true,
            },
            assert: 'record_successfully_inserted',
            enforceSecurity: false,
        })

        atf.server.recordUpdate({
            $id: Now.ID['cgb-atf-update-watched-issue'],
            table: issueTableName,
            recordId: issue.record_id,
            fieldValues: {
                description:
                    'Updated by ATF; this change should generate the watcher notification.',
            },
            assert: 'record_successfully_updated',
            enforceSecurity: false,
        })

        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['cgb-atf-validate-watcher-notification'],
            sourceNotification: Now.ref(
                'sysevent_email_action',
                'cgb-issue-watchers-updated-notification'
            ),
            conditions:
                'subjectLIKECGB Issue^bodyLIKEATF watcher notification update test',
        })
    }
)
