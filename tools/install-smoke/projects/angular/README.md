# Angular installation fixture

Both Angular and Angular SSR load the Oren stylesheets for the components on the page.
The initial bundle is approximately 1 MB, so the warning stays at 1 MB and the hard
limit is 1.1 MB. This leaves 10% headroom for additive components while still
catching substantial growth. Component stylesheet limits remain unchanged.
