function onChange(control, oldValue, newValue, isLoading) {
    if (isLoading) {
        return
    }

    var requiresResolution = newValue === 'resolved' || newValue === 'closed'
    g_form.setMandatory('resolution_notes', requiresResolution)

    if (requiresResolution) {
        g_form.showFieldMsg(
            'resolution_notes',
            'Explain how this issue was resolved before saving.',
            'info'
        )
    } else {
        g_form.hideFieldMsg('resolution_notes', true)
    }
}
