import '@servicenow/sdk/global'
import {
    Acl,
    ApplicationMenu,
    BooleanColumn,
    BusinessRule,
    ChoiceColumn,
    ClientScript,
    DateTimeColumn,
    EmailNotification,
    IntegerColumn,
    ListColumn,
    Record,
    ReferenceColumn,
    Role,
    ScheduledScript,
    StringColumn,
    Table,
} from '@servicenow/sdk/core'
import { logIssueChange, notifyWatchers, prepareIssue } from '../server/script'

const issueTableName = 'x_g_nci_cgb_spt_issue'

export const cgbSupportAgent = Role({
    name: 'x_g_nci_cgb_spt.agent',
    description: 'Can create, read, and update CGB Support issues.',
})

export const cgbSupportManager = Role({
    name: 'x_g_nci_cgb_spt.manager',
    description: 'Can manage and delete CGB Support issues.',
    containsRoles: [cgbSupportAgent],
})

export const x_g_nci_cgb_spt_issue = Table({
    name: issueTableName,
    label: 'CGB Issue',
    display: 'number',
    audit: true,
    extensible: false,
    allowClientScripts: true,
    allowUiActions: true,
    createAccessControls: false,
    accessibleFrom: 'package_private',
    schema: {
        number: StringColumn({
            label: [
                {
                    label: 'Number',
                    plural: 'Numbers',
                },
            ],
            default: 'javascript:global.getNextObjNumberPadded();',
            maxLength: 20,
            readOnly: true,
            readOnlyOption: 'instance_configured',
        }),
        short_description: StringColumn({
            label: [
                {
                    label: 'Short Description',
                    plural: 'Short Descriptions',
                },
            ],
            maxLength: 160,
            mandatory: true,
            textIndex: true,
        }),
        description: StringColumn({
            label: [
                {
                    label: 'Description',
                    plural: 'Descriptions',
                },
            ],
            maxLength: 4000,
            textIndex: true,
        }),
        jira_ticket: StringColumn({
            label: [
                {
                    hint: 'Related JIRA ticket key, such as CGB-1234.',
                    label: 'JIRA Ticket',
                    plural: 'JIRA Tickets',
                },
            ],
            maxLength: 50,
        }),
        watchers: ListColumn({
            label: [
                {
                    hint: 'ServiceNow users to notify when the issue changes.',
                    label: 'Watchers',
                    plural: 'Watchers',
                },
            ],
            referenceTable: 'sys_user',
            maxLength: 4000,
        }),
        category: ChoiceColumn({
            label: [
                {
                    label: 'Category',
                    plural: 'Categories',
                },
            ],
            choices: {
                access: {
                    label: 'Access',
                    sequence: 1,
                },
                account: {
                    label: 'Account',
                    sequence: 2,
                },
                data: {
                    label: 'Data',
                    sequence: 3,
                },
                software: {
                    label: 'Software',
                    sequence: 4,
                },
                other: {
                    label: 'Other',
                    sequence: 5,
                },
            },
            default: 'other',
            mandatory: true,
        }),
        component: ChoiceColumn({
            label: [
                {
                    label: 'Component',
                    plural: 'Components',
                },
            ],
            choices: {
                servicenow: {
                    label: 'ServiceNow',
                    sequence: 100,
                },
                medidata: {
                    label: 'Medidata',
                    sequence: 200,
                },
                qualtrics: {
                    label: 'Qualtrics',
                    sequence: 300,
                },
            },
        }),
        priority: ChoiceColumn({
            label: [
                {
                    label: 'Priority',
                    plural: 'Priorities',
                },
            ],
            choices: {
                '1': { label: '1 - Critical', sequence: 100 },
                '2': { label: '2 - High', sequence: 200 },
                '3': { label: '3 - Moderate', sequence: 300 },
                '4': { label: '4 - Low', sequence: 400 },
            },
            default: '3',
            mandatory: true,
        }),
        state: ChoiceColumn({
            label: [
                {
                    label: 'State',
                    plural: 'States',
                },
            ],
            choices: {
                new: { label: 'New', sequence: 100 },
                in_progress: { label: 'In Progress', sequence: 200 },
                on_hold: { label: 'On Hold', sequence: 300 },
                resolved: { label: 'Resolved', sequence: 400 },
                closed: { label: 'Closed', sequence: 500 },
            },
            default: 'new',
            mandatory: true,
        }),
        requested_for: ReferenceColumn({
            label: [
                {
                    label: 'Requested For',
                    plural: 'Requested Fors',
                },
            ],
            referenceTable: 'sys_user',
            cascadeRule: 'clear',
        }),
        assigned_to: ReferenceColumn({
            label: [
                {
                    label: 'Assigned To',
                    plural: 'Assigned Tos',
                },
            ],
            referenceTable: 'sys_user',
            cascadeRule: 'clear',
        }),
        due_date: DateTimeColumn({
            label: [
                {
                    label: 'Due Date',
                    plural: 'Due Dates',
                },
            ],
        }),
        resolution_notes: StringColumn({
            label: [
                {
                    label: 'Resolution Notes',
                    plural: 'Resolution Notes',
                },
            ],
            maxLength: 4000,
        }),
        active: BooleanColumn({
            label: [
                {
                    label: 'Active',
                    plural: 'Active',
                },
            ],
            default: true,
        }),
        escalation_count: IntegerColumn({
            label: [
                {
                    label: 'Escalation Count',
                    plural: 'Escalation Counts',
                },
            ],
            default: 0,
            readOnly: true,
            readOnlyOption: 'instance_configured',
        }),
        last_escalated_at: DateTimeColumn({
            label: [
                {
                    label: 'Last Escalated At',
                    plural: 'Last Escalated Ats',
                },
            ],
            readOnly: true,
            readOnlyOption: 'instance_configured',
        }),
    },
    autoNumber: {
        prefix: 'CGB',
        number: 1000,
        numberOfDigits: 7,
    },
    index: [
        {
            name: 'index',
            unique: false,
            element: 'requested_for',
        },
        {
            name: 'index2',
            unique: false,
            element: 'assigned_to',
        },
    ],
})

BusinessRule({
    $id: Now.ID['cgb-issue-prepare-and-validate'],
    name: 'CGB Issue - Prepare and validate',
    table: issueTableName,
    when: 'before',
    action: ['update', 'insert'],
    order: 100,
    active: true,
    description: 'Sets data-driven defaults, calculates due dates, and validates closure data.',
    script: prepareIssue,
})

BusinessRule({
    $id: Now.ID['cgb-issue-log-lifecycle-change'],
    name: 'CGB Issue - Log lifecycle change',
    table: issueTableName,
    when: 'after',
    action: ['update'],
    order: 200,
    active: true,
    filterCondition: 'stateVALCHANGES^ORpriorityVALCHANGES',
    description: 'Logs issue state and priority changes for operational traceability.',
    script: logIssueChange,
})

Record({
    $id: Now.ID['cgb-issue-updated-event'],
    table: 'sysevent_register',
    data: {
        suffix: 'issue.updated',
        event_name: 'x_g_nci_cgb_spt.issue.updated',
        description: 'Fired after a CGB Issue with watchers is updated.',
        table: issueTableName,
        fired_by: 'Business Rule: CGB Issue - Queue watcher notification',
        priority: 100,
        sys_customer_update: 'false',
        sys_replace_on_upgrade: 'false',
    },
})

BusinessRule({
    $id: Now.ID['cgb-issue-queue-watcher-notification'],
    name: 'CGB Issue - Queue watcher notification',
    table: issueTableName,
    when: 'after',
    action: ['update'],
    order: 300,
    active: false,
    description:
        'Legacy watcher event bridge; disabled after Watchers became a sys_user reference list.',
    script: notifyWatchers,
})

EmailNotification({
    $id: Now.ID['cgb-issue-watchers-updated-notification'],
    table: issueTableName,
    name: 'CGB Issue Updated - Watchers',
    description:
        'Notifies every user selected in Watchers whenever a CGB Issue is updated.',
    active: true,
    triggerConditions: {
        generationType: 'engine',
        onRecordUpdate: true,
    },
    recipientDetails: {
        recipientFields: ['watchers'],
        sendToCreator: true,
        excludeDelegates: true,
        isSubscribableByAllUsers: false,
    },
    emailContent: {
        subject: 'CGB Issue ${number} was updated',
        messageHtml:
            '<p>CGB Issue <strong>${number}</strong> was updated.</p><p><strong>Short description:</strong> ${short_description}</p><p><strong>State:</strong> ${state}</p><p><strong>Priority:</strong> ${priority}</p><p><strong>Assigned to:</strong> ${assigned_to}</p>',
        includeAttachments: false,
        omitWatermark: false,
        pushMessageOnly: false,
        forceDelivery: false,
    },
    category: 'c97d83137f4432005f58108c3ffa917a',
})

ClientScript({
    $id: Now.ID['cgb-issue-resolution-notes-policy'],
    name: 'CGB Issue - Require resolution notes',
    table: issueTableName,
    active: true,
    appliesExtended: false,
    global: true,
    uiType: 'all',
    isolateScript: true,
    type: 'onChange',
    field: 'state',
    description: 'Makes resolution notes mandatory when an issue is resolved or closed.',
    script: Now.include('../client/issue-state.client.js'),
})

ScheduledScript({
    $id: Now.ID['cgb-issue-overdue-escalation-job'],
    name: 'CGB Support - Escalate overdue issues',
    active: true,
    frequency: 'periodically',
    executionInterval: Duration({
        days: 20662,
        hours: 12,
        minutes: 40,
        seconds: 25,
    }),
    timeZone: 'America/New_York',
    script: Now.include('../server/escalate-overdue.server.js'),
    dayOfWeek: 'monday',
    dayOfMonth: 1,
    weekInMonth: 1,
    month: 1,
    executionStart: '2026-07-28 09:39:09',
})

Acl({
    $id: Now.ID['cgb-issue-read-acl'],
    type: 'record',
    table: issueTableName,
    operation: 'read',
    roles: [cgbSupportAgent],
    adminOverrides: true,
    description: 'Allow CGB Support agents to read issues.',
})

Acl({
    $id: Now.ID['cgb-issue-create-acl'],
    type: 'record',
    table: issueTableName,
    operation: 'create',
    roles: [cgbSupportAgent],
    adminOverrides: true,
    description: 'Allow CGB Support agents to create issues.',
})

Acl({
    $id: Now.ID['cgb-issue-write-acl'],
    type: 'record',
    table: issueTableName,
    operation: 'write',
    roles: [cgbSupportAgent],
    adminOverrides: true,
    description: 'Allow CGB Support agents to update issues.',
})

Acl({
    $id: Now.ID['cgb-issue-delete-acl'],
    type: 'record',
    table: issueTableName,
    operation: 'delete',
    roles: [cgbSupportManager],
    adminOverrides: true,
    description: 'Allow only CGB Support managers to delete issues.',
})

export const cgbSupportMenu = ApplicationMenu({
    $id: Now.ID['cgb-support-application-menu'],
    title: 'CGB Support',
    description: 'Manage and resolve CGB support issues.',
    hint: 'CGB Support',
    order: 100,
    roles: [cgbSupportAgent],
    active: true,
    category: '',
})

Record({
    $id: Now.ID['cgb-support-open-issues-module'],
    table: 'sys_app_module',
    data: {
        title: 'Open Issues',
        application: cgbSupportMenu,
        link_type: 'FILTER',
        name: issueTableName,
        filter: 'active=true^ORDERBYpriority^ORDERBYdue_date',
        hint: 'View active CGB issues',
        roles: ['x_g_nci_cgb_spt.agent'],
        active: true,
        order: 100,
    },
})

Record({
    $id: Now.ID['cgb-support-all-issues-module'],
    table: 'sys_app_module',
    data: {
        title: 'All Issues',
        application: cgbSupportMenu,
        link_type: 'LIST',
        name: issueTableName,
        hint: 'View all CGB issues',
        roles: ['x_g_nci_cgb_spt.agent'],
        active: true,
        order: 200,
    },
})

Record({
    $id: Now.ID['cgb-support-new-issue-module'],
    table: 'sys_app_module',
    data: {
        title: 'Create Issue',
        application: cgbSupportMenu,
        link_type: 'NEW',
        name: issueTableName,
        hint: 'Create a CGB issue',
        roles: ['x_g_nci_cgb_spt.agent'],
        active: true,
        order: 300,
    },
})

Record({
    $id: Now.ID['cgb-issue-demo-overdue'],
    $meta: { installMethod: 'demo' },
    table: issueTableName,
    data: {
        short_description: 'Access request has exceeded its target date',
        description: 'Sample issue used to demonstrate overdue escalation.',
        jira_ticket: 'CGB-1001',
        category: 'access',
        priority: '3',
        state: 'in_progress',
        due_date: '2025-01-01 12:00:00',
        active: true,
        escalation_count: 0,
    },
})

Record({
    $id: Now.ID['cgb-issue-demo-new'],
    $meta: { installMethod: 'demo' },
    table: issueTableName,
    data: {
        short_description: 'Unable to open the reporting dashboard',
        description: 'The dashboard returns an authorization error.',
        jira_ticket: 'CGB-1002',
        category: 'software',
        priority: '2',
        state: 'new',
        active: true,
        escalation_count: 0,
    },
})

Record({
    $id: Now.ID['cgb-issue-demo-resolved'],
    $meta: { installMethod: 'demo' },
    table: issueTableName,
    data: {
        short_description: 'Correct an account display name',
        description: 'The account display name did not match the directory record.',
        jira_ticket: 'CGB-1003',
        category: 'account',
        priority: '4',
        state: 'resolved',
        resolution_notes: 'Directory synchronization completed and the display name was verified.',
        active: false,
        escalation_count: 0,
    },
})
