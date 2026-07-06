
function JMVC_ItemRenderer(args) {
	if (args) {
		this.id = args.id;
	}
}

//JMVC_Button.prototype = new JMVC_Component();
JMVC_ItemRenderer.prototype.tagName = 'ItemRenderer';
JMVC_ItemRenderer.prototype.className = 'JMVC_ItemRenderer';
JMVC_ItemRenderer.prototype.preRender = function() {
}
JMVC_ItemRenderer.prototype.template = '';
