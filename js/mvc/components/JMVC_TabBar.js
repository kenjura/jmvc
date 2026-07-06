function JMVC_TabBar(args) {
	if (args) {
		this.id = args.id;
		this.data = args.data;
		this.viewStackId = args.viewStackId;
	}
}

JMVC_TabBar.isInComponentLibrary = true;

JMVC_TabBar.prototype = new JMVC_DataRepeater();
JMVC_TabBar.prototype.tagName = 'TabBar';
JMVC_TabBar.prototype.className = 'JMVC_TabBar';
JMVC_TabBar.prototype.viewStackId = null;
JMVC_TabBar.prototype.itemLabelField = 'label';

JMVC_TabBar.prototype.template = '<div id="{~id~}" class="JMVC_TabBar">{~component.repeatedHtml~}</div>';

JMVC_TabBar.prototype.itemRenderer = '<Tab label="{item.label}" selected="{item.selected}"/>';

JMVC_TabBar.prototype.tabClicked = function(tab) {
	// all click events on a tab automatically call this function
	// "tab" is a pointer to the Tab component instance
	
	// select the clicked tab; unselect all others
	for (var i = 0; i < this.components.length; i++) {
		var comp = this.components[i];
		if (comp instanceof JMVC_Tab) {
			if (comp == tab) comp.getHTMLNode().setAttribute('selected','true');
			else comp.getHTMLNode().setAttribute('selected','false');
		}
	}
	
	// automatically handle viewStack integration
	if (this.viewStackId) {
		var tabIndex = -1;
		for (var i = 0; i < this.components.length; i++) {
			if (this.components[i] == tab) {
				tabIndex = i;
				break;
			}
		}
		if (tabIndex > -1) {
			var viewStack = JMVC_Component.getComponentByHTMLNodeId(this.viewStackId);
			if (!viewStack) error('JMVC_TabBar > tabClicked > could not find viewStack "'+this.viewStackId+'".');
			else viewStack.setSelected(tabIndex);
		}
	}
}