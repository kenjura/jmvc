function JMVC_ViewStack(args) {
	if (args) {
		this.id = args.id;
		this.data = args.data;
	}
}

JMVC_ViewStack.isInComponentLibrary = true;

JMVC_ViewStack.prototype = new JMVC_Component();
JMVC_ViewStack.prototype.tagName = 'ViewStack';
JMVC_ViewStack.prototype.className = 'JMVC_ViewStack';

JMVC_ViewStack.prototype.template = '<div id="{~id~}" class="JMVC_ViewStack">{~renderedInnerHTML~}</div>';

JMVC_ViewStack.prototype.creationComplete = function() {
	var e = g(this.id);
	if (!e) {
		error('JMVC_ViewStack > postRender > could not find HTML element matching this component. ID='+this.id);
		return;
	}
	
	// go through subnodes; assign a class to each
	var views = e.childNodes;
	for (var i =0; i < views.length; i++) {
		var view = views[i];
		if (view.nodeType==Node.ELEMENT_NODE) addClass(views[i],'JMVC_ViewStack_View');
	}	
}

JMVC_ViewStack.prototype.setSelected = function(selected) {
	// selected: variant
	//  -- int: assumed to be index of childNodes
	//  -- string: if begins with #, assumed to be an ID. if begins with ., assumed to be a className. else, assumed to be tagName
	
	var viewStack = this.getHTMLNode();
	
	var nodeToSelect = null
	switch (true) {
		case (typeof(selected)=='number'): 
			var nodes = viewStack.childNodes;
			var j = 0;
			for (var i = 0; i < nodes.length; i++) {
				if (nodes[i].nodeType==Node.ELEMENT_NODE) {
					if (j++>=selected) {
						nodeToSelect = nodes[i];
						break;
					}
				}
			}
			break;
		case (typeof(selected)=='string'):
			switch (true) {
				case (selected.substr(0,1)=='#'): nodeToSelect = document.getElementByID(selected.substr(1)); break;
				case (selected.substr(0,1)=='.'): 
					var nodes = viewStack.getElementsByClassName(selected.substr(1));
					if (nodes.length>0) nodeToSelect = nodes[0];
					break;
				default:
					var nodes = viewStack.getElementsByTagName(selected.substr(1));
					if (nodes.length>0) nodeToSelect = nodes[0];
					break;					
			}
			break;
	}
	
	if (nodeToSelect==null) {
		error('JMVC_ViewStack > setSelected > could not find a View matching selection "'+selected+'".');
		return;
	}
	
	// set all to non-selected except our selected node
	var views = viewStack.childNodes;
	for (var i = 0; i < views.length; i++) {
		var view = views[i];
		if (view.nodeType==Node.ELEMENT_NODE) {
			if (views[i]==nodeToSelect) views[i].setAttribute('selected','true');
			else views[i].setAttribute('selected','false');
		}
	}
}

JMVC_ViewStack.prototype.preRender = function() {
	// THIS SHOULD BE IN JMVC_CONTAINER!!!
	
	// render data
	if (typeof(this.data)=='string') this.data = Databinding.evaluate(this.data);
	
	var itemHtml = '';
	
	// get the DOMObject to parse
	var doc;
	var DOMObject;
	var type;
	
	var innerHtml = this.innerHTML;
	/*
	var _this = this;
	ir = ir.replace(  /\{~([^\}]*)~\}/g , function(entireMatch, strToEval) {
		return eval(strToEval); 
	});
	*/
	doc = XMLUtil.convertRawXmlToDocument(innerHtml);
	DOMObject = doc.documentElement;
	
	this.components = [];
		
	var components = JMVC_Parser.parse(DOMObject);
	for (var j = 0; j < components.length; j++) {
		components[j].item = this.data;
	}
	this.components = components;
	
	var clone = DOMObject.cloneNode(true);
	var newDOMObject = JMVC_Renderer.render(components, clone);	
	itemHtml = XMLUtil.XMLToString(newDOMObject,'bodyOnly');
	
	// render anything in the itemRenderer block that wasn't covered by the component.render() inside JMVC_Renderer.render()
	//itemHtml = Template.render({template:itemHtml,item:this.data[i]});
	var _this = this;
	_this.item = this.data;
	itemHtml = itemHtml.replace( /{([^}]*)}/gi , function(entireMatch, strToEval) {
		return Template.eval(strToEval, _this);
	});
	
	// append
	this.renderedInnerHTML = itemHtml;
	
	// create parent-child connection
	for (var i = 0; i < this.components.length; i++) {
		this.components[i].parent = this;
	}
	
	/*
	this.repeatedHtml = '';
	var itemHtml = '';
	var obj = { template: this.itemRenderer };
	for (var i = 0; i < this.data.length; i++) {
		obj.item = this.data[i];
		itemHtml = Template.render(obj);
		this.repeatedHtml += itemHtml;
	}
	*/
}