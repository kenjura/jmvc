function JMVC_Button(args) {
	if (args) {
		this.id = args.id;
		this.data = args.data;
		this.label = args.label;
		this.click = args.click;
	}
	
	
	// to do: allow for onclick to be changed, re-binding the Controller
}

JMVC_Button.isInComponentLibrary = true;
JMVC_Button.prototype = new JMVC_Component();
JMVC_Button.prototype.tagName = 'Button';
JMVC_Button.prototype.className = 'JMVC_Button';
JMVC_Button.prototype.label = '';


JMVC_Button.prototype.preRender = function() {
	Controller.register('JMVC_Button_Click_id:'+this.id,this.handleClick,this);
}
JMVC_Button.prototype.template = '<div id="{~id~}" class="JMVC_Button" onclick="Controller.notify(\'JMVC_Button_Click_id:{~id~}\')">{~label~}</div>';

JMVC_Button.prototype.handleClick = function(event) {
	var onclick = eval(this.click);
	if (typeof(onclick)=='function') onclick.call(this,event);
}