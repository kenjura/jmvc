function JMVC_Tab(args) {
	if (args) {
		this.id = args.id;
		this.data = args.data;
		this.label = args.label;
		this.selected = args.selected;
	}
}

JMVC_Tab.isInComponentLibrary = true;
JMVC_Tab.prototype = new JMVC_Component();
JMVC_Tab.prototype.tagName = 'Tab';
JMVC_Tab.prototype.className = 'JMVC_Tab';
JMVC_Tab.prototype.label = '';
JMVC_Tab.prototype.selected = '';

JMVC_Tab.prototype.preRender = function() {
	Controller.register('JMVC_Tab_Click_id:'+this.id,this.handleClick,this);
}
JMVC_Tab.prototype.template = '<div id="{~id~}" class="JMVC_Tab" selected="{~selected~}" onclick="Controller.notify(\'JMVC_Tab_Click_id:{~id~}\')">{~label~}</div>';

JMVC_Tab.prototype.handleClick = function(event) {
	// handle user-specified click event
	var onclick = eval(this.click);
	if (typeof(onclick)=='function') onclick.call(this,event);
	
	// send click event to parent, if present
	if (this.parent && this.parent.tabClicked) this.parent.tabClicked(this);
}