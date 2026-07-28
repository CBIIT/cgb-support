# CGB Support

ServiceNow Fluent application for tracking and resolving CGB support issues.

## Included resources

- `CGB Issue` table (`x_g_nci_cgb_spt_issue`) with CGB auto-numbering, JIRA tracking, and `sys_user` watchers
- Agent and manager roles with table ACLs
- CGB Support application menu with open, all, and create issue modules
- Before-save closure validation, defaulting, and lifecycle logging business rules
- Client-side resolution-notes enforcement
- Update notification delivered to every selected watcher's user-record email
- Hourly overdue-issue escalation
- Optional demo issue records

## Build and install

```sh
npm install
npm run build
```

Configure a ServiceNow instance before installing:

```sh
npx now-sdk auth --add <instance-url> --type oauth --alias cgb-support
npx now-sdk auth --use cgb-support
npm run deploy
```

Assign `x_g_nci_cgb_spt.agent` to support users and
`x_g_nci_cgb_spt.manager` to users who may delete issues.
