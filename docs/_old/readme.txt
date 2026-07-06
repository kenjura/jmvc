JMVC is a JavaScript framework.

It lets you make client-side apps really easy. It uses DATABINDING, similar to Flex. It is based on an MVC framework vaguely similar to PureMVC.

In a nutshell:
 - Controller: a universal controller handles cross-class communication simply and effectively by passing Notifications with payloads.
 - Model: store your data in VOs, which you create and access through Proxies. Unlike PureMVC, you need not use a Proxy for every tiny niggling detail; Proxies are more like Factories. They encapsulate logic to get and create new VO objects. When data access (i.e. AJAX calls) is required, they farm out to the DAL, which has Provider objects to encapsulate service calls, JSON/XML parsing, etc.
 - View: the real heart of the matter. JMVC provides a Component class. Components can contain other components. Components can render, using an HTML-like syntax that is easy to write. Most importantly: they can bind to properties in the model which are DATABOUND…any time such properties change, the view AUTOMATICALLY updates to reflect the changes. ZOMFG!!!

How to use it:
 - super brief version…
 - any instance of JMVC_Component can handle databound data
 - any property anywhere in your JS can be bound. Simply invoke Databinding.bind(object, propertyName, localVariableName). Seriously. That's it.
 - any JMVC_Component whose 'data' property contains one or more bound variables will automatically re-render itself whenever they update. That's it. That is seriously all you have to do.


quick list of requirements yet to complete:
 - fully implement databinding (instead of current hack job)
 - all components must have an HTML element with matching ID
 - so they can update themselves without updating all HTML in the chain
 - detect repetitive updates; example: some idiot binds to 'foo', which is an array. a command fills 'foo' with hundreds of elements. *each time*, that will call DataBoundValueChanged. Detect this and thwart it. (timer?)
 - test in other browser; if new-style setter intercept doesn't work, old-style might.
 - core components:
 - - Button, TabBar, ViewStack, Label, TextInput, TextButton, Group
 - - maybe: Vector (SVG/Flash)
 - - jQuery required: Modal, Window
 - - html5: 