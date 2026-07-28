import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '59970aa2871ecfd0ab1cfd57cebb35d4': {
                        table: 'sys_scope_privilege'
                        id: '59970aa2871ecfd0ab1cfd57cebb35d4'
                    }
                    '90c6422687dacfd0ab1cfd57cebb35b4': {
                        table: 'sys_scope_privilege'
                        id: '90c6422687dacfd0ab1cfd57cebb35b4'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '4bf7a477069c46ddb0f4c08d4fec97d2'
                    }
                    'cgb-atf-create-watcher-user': {
                        table: 'sys_atf_step'
                        id: 'dbf547bd9d4943c4af205370a19fec2c'
                    }
                    'cgb-atf-insert-watched-issue': {
                        table: 'sys_atf_step'
                        id: '4e72b13b058046d3901ec927ebc13171'
                    }
                    'cgb-atf-update-watched-issue': {
                        table: 'sys_atf_step'
                        id: '0c799841e9764c87b47c43b179844dce'
                    }
                    'cgb-atf-validate-watcher-notification': {
                        table: 'sys_atf_step'
                        id: '868f89b5acaf4d7ea89619e06b1e1a0a'
                    }
                    'cgb-issue-create-acl': {
                        table: 'sys_security_acl'
                        id: 'aeec894dfb974697933ff8d98b4ad691'
                    }
                    'cgb-issue-delete-acl': {
                        table: 'sys_security_acl'
                        id: '19cdf8475ebb4629825584aa0ad4ab8a'
                    }
                    'cgb-issue-demo-new': {
                        table: 'x_g_nci_cgb_spt_issue'
                        id: '950c6194f3264ad08317f9a0a3c411f9'
                    }
                    'cgb-issue-demo-overdue': {
                        table: 'x_g_nci_cgb_spt_issue'
                        id: 'b186f9701c014ce4a17f2f4a63fe6a5b'
                    }
                    'cgb-issue-demo-resolved': {
                        table: 'x_g_nci_cgb_spt_issue'
                        id: '4656b61e46d04edfb07d21074beef36b'
                    }
                    'cgb-issue-log-lifecycle-change': {
                        table: 'sys_script'
                        id: '1d472cb77a0246908918c658efbcff50'
                    }
                    'cgb-issue-overdue-escalation-job': {
                        table: 'sysauto_script'
                        id: '887539149ebf478a812e43178493c6aa'
                    }
                    'cgb-issue-prepare-and-validate': {
                        table: 'sys_script'
                        id: 'bd9e096a4c7f4e129a411bf2c10a62f8'
                    }
                    'cgb-issue-queue-watcher-notification': {
                        table: 'sys_script'
                        id: 'f37ebdaf9b494164a7ca1676f84f622e'
                    }
                    'cgb-issue-read-acl': {
                        table: 'sys_security_acl'
                        id: '6e34e5bb1ba1445797a0f362fce6eb85'
                    }
                    'cgb-issue-resolution-notes-policy': {
                        table: 'sys_script_client'
                        id: '8313beb6c80e488aa764c76ad4f0b0dd'
                    }
                    'cgb-issue-updated-event': {
                        table: 'sysevent_register'
                        id: 'b7ded35b22e8466f92343d34dda7ff29'
                    }
                    'cgb-issue-watchers-notification-atf': {
                        table: 'sys_atf_test'
                        id: '512a7a8bab304e57aca646dbbd33bde6'
                    }
                    'cgb-issue-watchers-updated-notification': {
                        table: 'sysevent_email_action'
                        id: 'c7b9b99f146541c5adbb4a3d810ba649'
                    }
                    'cgb-issue-write-acl': {
                        table: 'sys_security_acl'
                        id: 'f30ca4c4bf9c4b318e753fc7dbd56726'
                    }
                    'cgb-support-all-issues-module': {
                        table: 'sys_app_module'
                        id: '6c7fc0aeb8914624aace3fac913fbccf'
                    }
                    'cgb-support-application-menu': {
                        table: 'sys_app_application'
                        id: '2a05925eca7c425e8eccd458043da84a'
                    }
                    'cgb-support-new-issue-module': {
                        table: 'sys_app_module'
                        id: 'a266a89e5fcd4c8381ad318a2d2aed73'
                    }
                    'cgb-support-open-issues-module': {
                        table: 'sys_app_module'
                        id: '0f331dd613544873a3b30ef1ecd69f27'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '8a708ec3a1c3431899aee0f35b4c2072'
                    }
                    'src_server_escalate-overdue_server_js': {
                        table: 'sys_module'
                        id: '61f4d51fc1fa492da4f4b14a723f074e'
                    }
                    src_server_script_js: {
                        table: 'sys_module'
                        id: 'd841e8f62d754be6ab1c140805ff2006'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '09b0c7511d9f406199187465abe4d969'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0bd11fa9a98c4406b59a6b0b75f52ca9'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0fd80954d3bc4105883f45b8277919d9'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'state'
                            value: 'on_hold'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '0fe74662d0b94168af365b591f048c2a'
                        key: {
                            category: 'x_g_nci_cgb_spt_issue'
                            prefix: 'CGB'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '13eada2a87920314ab1cfd57cebb35ac'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '13eada2a87920314ab1cfd57cebb35b1'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '18'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '13eada2a87920314ab1cfd57cebb35b6'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '26'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '17eada2a87920314ab1cfd57cebb35b2'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'last_escalated_at'
                            position: '20'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1a117fc35d53447085aa7465ffaede02'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1a917bc3e5d342328a17497abd905c11'
                        key: {
                            document_key: '4e72b13b058046d3901ec927ebc13171'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1beada2a87920314ab1cfd57cebb35ae'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1beada2a87920314ab1cfd57cebb35b3'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'resolution_notes'
                            position: '22'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1c94996ec3f047909146644e7166dc96'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'requested_for'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1feada2a87920314ab1cfd57cebb35af'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1feada2a87920314ab1cfd57cebb35b4'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'jira_ticket'
                            position: '24'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '20d577f9a3134c0d8e4242c1539679bf'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'escalation_count'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '21913cd4c6454c1bb77fd08363a35ad1'
                        key: {
                            logical_table_name: 'x_g_nci_cgb_spt_issue'
                            col_name_string: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '21ae0a6a87120314ab1cfd57cebb3590'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2386a72dfb91426494b0a88351335bdf'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '24728d6432784f1b9adfebd429bccc7e'
                        key: {
                            sys_security_acl: 'f30ca4c4bf9c4b318e753fc7dbd56726'
                            sys_user_role: {
                                id: '7189d324361a4a7c9ce0e907e88366ba'
                                key: {
                                    name: 'x_g_nci_cgb_spt.agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '25ae0a6a87120314ab1cfd57cebb358c'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '25ae0a6a87120314ab1cfd57cebb3591'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'category'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '25ae0a6a87120314ab1cfd57cebb35ad'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'resolution_notes'
                            position: '19'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '26cd70e6a1cc43639490e1ad1c148f7d'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'component'
                            value: 'medidata'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '29ae0a6a87120314ab1cfd57cebb3592'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'due_date'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '29ae0a6a87120314ab1cfd57cebb35ae'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'jira_ticket'
                            position: '21'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2aa08784fa89417994eae6df85d4bbbf'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'component'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2cca151301fd494c960cd2a9868996b4'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'assigned_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2dae0a6a87120314ab1cfd57cebb358e'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'submitter_email'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2dae0a6a87120314ab1cfd57cebb35af'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '23'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '317ad134094a40659c9724cbcd0e9b50'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '34641ce8dfc841079440301a45349ba5'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '352642a687dacfd0ab1cfd57cebb3513'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '36dadc659fcf46cd8d49e495e32bee1b'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'requested_for'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '3926ca6687dacfd0ab1cfd57cebb3534'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '39792ba95f3e4f0ab31ef365051a7170'
                        key: {
                            sys_security_acl: '6e34e5bb1ba1445797a0f362fce6eb85'
                            sys_user_role: {
                                id: '7189d324361a4a7c9ce0e907e88366ba'
                                key: {
                                    name: 'x_g_nci_cgb_spt.agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '39fafc4cd3cd46169c828465fe72acaf'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'category'
                            value: 'access'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3a205a1e16aa4d368aa9f62dcfe6a9dd'
                        key: {
                            document_key: '868f89b5acaf4d7ea89619e06b1e1a0a'
                            variable: 'd30577f4c3033300eaac11fe81d3ae3e'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4a2642a687dacfd0ab1cfd57cebb353e'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '24'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4b636d86840841b6a70e0ce460f2bdaf'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4d27d409b01d4720bc38d3acdb8a2cd2'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'resolution_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4dfa4dca854c46a58d78dc425166964e'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'component'
                            value: 'qualtrics'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4fc5f5b8c0a84109aacb8028bb26bba6'
                        deleted: true
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'submitter_email'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '50f5ce2687dacfd0ab1cfd57cebb3565'
                        key: {
                            list_id: {
                                id: '58f5ce2687dacfd0ab1cfd57cebb3561'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '510d1f7e9f4e46d894103fa53dea8b4c'
                        key: {
                            document_key: '0c799841e9764c87b47c43b179844dce'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '54f5ce2687dacfd0ab1cfd57cebb3564'
                        key: {
                            list_id: {
                                id: '58f5ce2687dacfd0ab1cfd57cebb3561'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '54f5ce2687dacfd0ab1cfd57cebb3567'
                        key: {
                            list_id: {
                                id: '58f5ce2687dacfd0ab1cfd57cebb3561'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '55dd150bf9b643a694d748f30c1c06d8'
                        deleted: true
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'submitter_email'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '560e264c0a6e41a78e71c83f73ced0b0'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'category'
                            value: 'software'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '58f5ce2687dacfd0ab1cfd57cebb3561'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '58f5ce2687dacfd0ab1cfd57cebb3566'
                        key: {
                            list_id: {
                                id: '58f5ce2687dacfd0ab1cfd57cebb3561'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'jira_ticket'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5a541639e2ac47e3a036ecdc19e4f01e'
                        key: {
                            document_key: 'dbf547bd9d4943c4af205370a19fec2c'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '5cf5ce2687dacfd0ab1cfd57cebb3565'
                        key: {
                            list_id: {
                                id: '58f5ce2687dacfd0ab1cfd57cebb3561'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'due_date'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5da9ff8f14fe4c5397ee277c3cc51533'
                        key: {
                            document_key: 'dbf547bd9d4943c4af205370a19fec2c'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '5dbb81234c9b444899308bfc44af18a4'
                        key: {
                            logical_table_name: 'x_g_nci_cgb_spt_issue'
                            col_name_string: 'requested_for'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5f8eba507a7641048890db2363dfc45c'
                        key: {
                            document_key: '4e72b13b058046d3901ec927ebc13171'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6110e4f7b01f460da222a64702b82738'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'escalation_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '622eef7f67a04b92b09ef4d6a785c6d3'
                        key: {
                            document_key: 'dbf547bd9d4943c4af205370a19fec2c'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '68cf6545b14f4d2ba7b4d13de2ab2d8e'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'state'
                            value: 'resolved'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '68d667d5b7254734adbdd5feb5318c12'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '7189d324361a4a7c9ce0e907e88366ba'
                        key: {
                            name: 'x_g_nci_cgb_spt.agent'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '72a8d700644f49d78ecfe42aee8134c2'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'due_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '72ceb40a974949619f40839d9f0c85a6'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '72e3cfcb5b3a40b59bbacf9a0f7dcbb7'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'jira_ticket'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '73075dce79b24abebeb95850d39842b5'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7770e60e249247cdb534df6d840d7194'
                        key: {
                            document_key: '0c799841e9764c87b47c43b179844dce'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '781d374e131f42529fd021633f13e97d'
                        key: {
                            document_key: 'dbf547bd9d4943c4af205370a19fec2c'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7e716c527b15460aa412848bfa0bd196'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'state'
                            value: 'in_progress'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7f432309a0714c66a61e4b9f6dc138bc'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'priority'
                            value: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7f77ec16221f4777995732b9e3ff68c6'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '80747196ef834754b7d078742669cd68'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'watchers'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '81ddc57b4c3e4bbe88a0648d884faa6c'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '822642a687dacfd0ab1cfd57cebb3526'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '822642a687dacfd0ab1cfd57cebb3529'
                        deleted: false
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '822642a687dacfd0ab1cfd57cebb352c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '822642a687dacfd0ab1cfd57cebb352f'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'jira_ticket'
                            position: '20'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '83517b9c57fa454b9d63d123d07a902d'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'priority'
                            value: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '85fc250a43494cdc9516df233af9a4da'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'short_description'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '862642a687dacfd0ab1cfd57cebb3528'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'category'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '862642a687dacfd0ab1cfd57cebb352b'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '862642a687dacfd0ab1cfd57cebb352e'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '19'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '862642a687dacfd0ab1cfd57cebb3531'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '23'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '88917493dc364b1aa21a0410ef36cfe8'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '88a096d1c8ff4390855f59d3826c92d2'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'jira_ticket'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '88f85513c57448628b96b8fd607459ed'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8a2642a687dacfd0ab1cfd57cebb3527'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'requested_for'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8a2642a687dacfd0ab1cfd57cebb352a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'last_escalated_at'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8a2642a687dacfd0ab1cfd57cebb352d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'submitter_email'
                            position: '18'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8a2642a687dacfd0ab1cfd57cebb3530'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '22'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8e2642a687dacfd0ab1cfd57cebb3526'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8e2642a687dacfd0ab1cfd57cebb3529'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'due_date'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8e2642a687dacfd0ab1cfd57cebb352c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'resolution_notes'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8e2642a687dacfd0ab1cfd57cebb352f'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '21'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8ef6270788d1472cb72b3c8a51476953'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'last_escalated_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '92394f40765847a2b427fdf80afce1ef'
                        key: {
                            sys_security_acl: '19cdf8475ebb4629825584aa0ad4ab8a'
                            sys_user_role: {
                                id: 'c6b737e5b74247eab5d02fdd3d0f666f'
                                key: {
                                    name: 'x_g_nci_cgb_spt.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '93eada2a87920314ab1cfd57cebb35af'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'watchers'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '93eada2a87920314ab1cfd57cebb35b4'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '23'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '942d616137a84bb3b602b33042d9aeba'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'priority'
                            value: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9444ddd470814f18bca95dffc2b75592'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'resolution_notes'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '963dfb3c401f490e8a9b4f268c4efd36'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'component'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '97eada2a87920314ab1cfd57cebb35b0'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'requested_for'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '97eada2a87920314ab1cfd57cebb35b5'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '25'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '997b9f4e9cee42bea42f755a73fea96d'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'state'
                            value: 'closed'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9bbdbea020e044d7874d319a6fe260bc'
                        key: {
                            sys_security_acl: 'aeec894dfb974697933ff8d98b4ad691'
                            sys_user_role: {
                                id: '7189d324361a4a7c9ce0e907e88366ba'
                                key: {
                                    name: 'x_g_nci_cgb_spt.agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9be3e2283450418890f9344a49073ff5'
                        key: {
                            document_key: '0c799841e9764c87b47c43b179844dce'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9beada2a87920314ab1cfd57cebb35ac'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'component'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9beada2a87920314ab1cfd57cebb35b1'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'due_date'
                            position: '19'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9beada2a87920314ab1cfd57cebb35b6'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '27'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9deaaca982fd4b418ef355ab25abd2ec'
                        key: {
                            document_key: '4e72b13b058046d3901ec927ebc13171'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9feada2a87920314ab1cfd57cebb35ad'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'category'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9feada2a87920314ab1cfd57cebb35b2'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '21'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9ff011b0715b492e9ca9aff8ef451b4e'
                        key: {
                            document_key: 'dbf547bd9d4943c4af205370a19fec2c'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a1ae0a6a87120314ab1cfd57cebb358e'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a1ae0a6a87120314ab1cfd57cebb3593'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'last_escalated_at'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a1ae0a6a87120314ab1cfd57cebb35af'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '22'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a5ae0a6a87120314ab1cfd57cebb358f'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'watchers'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a9ae0a6a87120314ab1cfd57cebb358b'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a9ae0a6a87120314ab1cfd57cebb3590'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'requested_for'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a9ae0a6a87120314ab1cfd57cebb35ac'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '18'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ac1d5458efa24c15bca4f5a048ae9729'
                        key: {
                            document_key: 'dbf547bd9d4943c4af205370a19fec2c'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'adae0a6a87120314ab1cfd57cebb358c'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'adae0a6a87120314ab1cfd57cebb3591'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'adae0a6a87120314ab1cfd57cebb35ad'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '20'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ae370493c76a4350b93ba12eea6f5f92'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'category'
                            value: 'data'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b30f6ffffe1e4157841ba1729481fe4c'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bf43bd29981946669eb83d1c3c579fc7'
                        key: {
                            document_key: '4e72b13b058046d3901ec927ebc13171'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c0788047057e4dee8a723a127efb01ed'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'category'
                            value: 'other'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c22642a687dacfd0ab1cfd57cebb3515'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'escalation_count'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c22642a687dacfd0ab1cfd57cebb3518'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'watchers'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c62642a687dacfd0ab1cfd57cebb3514'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c62642a687dacfd0ab1cfd57cebb3517'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'c6b737e5b74247eab5d02fdd3d0f666f'
                        key: {
                            name: 'x_g_nci_cgb_spt.manager'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c817c1333a5d4430b92b2ad6c116bea1'
                        deleted: true
                        key: {
                            sys_ui_section: '3926ca6687dacfd0ab1cfd57cebb3534'
                            element: 'component'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c9c0204a34cd4f88864bfd6324d32d42'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'last_escalated_at'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ca2642a687dacfd0ab1cfd57cebb3516'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '4'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'cbda5b2aea5f4d39b4b8d21da33e2cbf'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cd80663702e34913b73f80b6eee1fb07'
                        key: {
                            document_key: 'dbf547bd9d4943c4af205370a19fec2c'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cdc793b71fb54460abd03555eaf08e2b'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'watchers'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ce2642a687dacfd0ab1cfd57cebb3515'
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ce2642a687dacfd0ab1cfd57cebb3518'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '3926ca6687dacfd0ab1cfd57cebb3534'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd0f5ce2687dacfd0ab1cfd57cebb3566'
                        key: {
                            list_id: {
                                id: '58f5ce2687dacfd0ab1cfd57cebb3561'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'escalation_count'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd15586bda61a4948abfca6267e0c2443'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'short_description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd49a93b29cd842fab7f649d97ea0486f'
                        key: {
                            document_key: '868f89b5acaf4d7ea89619e06b1e1a0a'
                            variable: '13a08fa0c3033300eaac11fe81d3aecf'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd4f5ce2687dacfd0ab1cfd57cebb3565'
                        key: {
                            list_id: {
                                id: '58f5ce2687dacfd0ab1cfd57cebb3561'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'd58b572b1ef643a9bde18c1fe2937a48'
                        key: {
                            role: {
                                id: 'c6b737e5b74247eab5d02fdd3d0f666f'
                                key: {
                                    name: 'x_g_nci_cgb_spt.manager'
                                }
                            }
                            contains: {
                                id: '7189d324361a4a7c9ce0e907e88366ba'
                                key: {
                                    name: 'x_g_nci_cgb_spt.agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd8f5ce2687dacfd0ab1cfd57cebb3563'
                        key: {
                            list_id: {
                                id: '58f5ce2687dacfd0ab1cfd57cebb3561'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd8f5ce2687dacfd0ab1cfd57cebb3564'
                        key: {
                            list_id: {
                                id: '58f5ce2687dacfd0ab1cfd57cebb3561'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dc809736eab64304a67384b8759ac24e'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'dcf5ce2687dacfd0ab1cfd57cebb3566'
                        key: {
                            list_id: {
                                id: '58f5ce2687dacfd0ab1cfd57cebb3561'
                                key: {
                                    name: 'x_g_nci_cgb_spt_issue'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'last_escalated_at'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e1476aeb6bb448fbab8b293518a0890a'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'component'
                            value: 'servicenow'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e288946565bb4562a567ffc0338e9186'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'category'
                            value: 'account'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'e47acae2b8c24e53ad160b80bc71de4c'
                        key: {
                            field: 'record_id'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            id: '0c799841e9764c87b47c43b179844dce'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e5eb1ec8f9b347369edf2cce10f417b7'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'component'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e6437f38e6484f67bba1d8610d0a8667'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e74f7f2fc08d4751bd4d85fe0baab8c9'
                        key: {
                            document_key: '868f89b5acaf4d7ea89619e06b1e1a0a'
                            variable: '92c42ff0c3033300eaac11fe81d3aec0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ebc19f8feec54f199dbbbc14df60b830'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'state'
                            value: 'new'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'f1c9550845a94af7bd0450eef30127da'
                        key: {
                            field: 'field_values'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            id: '4e72b13b058046d3901ec927ebc13171'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f37f9fef7d494afd87ca66c2787af6ea'
                        key: {
                            document_key: '0c799841e9764c87b47c43b179844dce'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f560169583f04209b939eb28d718ac47'
                        key: {
                            document_key: '0c799841e9764c87b47c43b179844dce'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f5a4b348f4fa489fa0bcd32ab107b4d7'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f66787fa4043494caf50789b60fc827e'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'priority'
                            value: '2'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'fb828bce302f47c08b1088d4146afe95'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fe13d0dbafae4de590535d25045a839a'
                        key: {
                            name: 'x_g_nci_cgb_spt_issue'
                            element: 'due_date'
                        }
                    },
                ]
            }
        }
    }
}
