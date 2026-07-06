function JMVC_TabNavigator(args) {
	if (args) {
		this.id = args.id;
		this.data = args.data;
	}
}

JMVC_TabNavigator.isInComponentLibrary = true;

JMVC_TabNavigator.prototype = new JMVC_Component();
JMVC_TabNavigator.prototype.tagName = 'TabNavigator';
JMVC_TabNavigator.prototype.className = 'JMVC_TabNavigator';

JMVC_TabNavigator.prototype.template = '<div id="{~id~}" class="JMVC_TabNavigator"><TabBar data="{data}"></TabBar></div>';

//JMVC_TabNavigator.prototype.itemRenderer = '<Tab label="{item.label}"/>';