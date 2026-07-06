function JMVC_DataRepeater(args) {
	if (args) {
		this.id = args.id;
		this.data = args.data;
		this.itemRenderer = args.itemRenderer;
	}
}

JMVC_DataRepeater.isInComponentLibrary = true;
JMVC_DataRepeater.prototype = new JMVC_Component();
JMVC_DataRepeater.prototype.tagName = 'DataRepeater';
JMVC_DataRepeater.prototype.className = 'JMVC_DataRepeater';

JMVC_DataRepeater.prototype.itemRendererId = '';
JMVC_DataRepeater.prototype.repeatedHtml = '';

JMVC_DataRepeater.prototype.template = '<div id="{~id~}" class="JMVC_DataRepeater">{~component.repeatedHtml~}</div>';


JMVC_DataRepeater.prototype.preRender = function() {
	// render repeated data
	if (typeof(this.data)=='string') this.data = Databinding.evaluate(this.data);
	if (!this.data.length) {
		error('JMVC_DataRepeater > preRender > data does not have a length property. Aborting render...');
		return;
	}
	
	this.repeatedHtml = '';
	var itemHtml = '';
	//var obj = { template: this.itemRenderer };
	//var DOMObject = XMLUtil.getXML(this.itemRenderer.innerHTML.trim());	
	
	// get the DOMObject to parse
	var doc;
	var DOMObject;
	var type;
	//  -- if the ItemRender was written in the document body, the Parser will have already parsed it. No need to do it again...
	if (typeof(this.itemRenderer)=='object') {
		doc = document;
		DOMObject = this.itemRenderer.tag;
		type = 'html';
	}
	//  -- if not, let's parse it now, assuming something weird hasn't happened...
	else if (typeof(this.itemRenderer)=='string') {
		var ir = this.itemRenderer;
		/*
		var _this = this;
		ir = ir.replace(  /\{~([^\}]*)~\}/g , function(entireMatch, strToEval) {
			return eval(strToEval); 
		});
		*/
		doc = XMLUtil.convertRawXmlToDocument(ir);
		DOMObject = doc.documentElement;
		type = 'xml';
	} else {
		error('JMVC_DataRepeater > preRender > something is wrong. this.itemRenderer is neither an object nor a string! Aborting preRender! Expect errors during render.');
		this.repeatedHtml = 'asdfasdfasd';
		return;
	}
	
	// old method: for each item in data, do full JVML parse and render, then render each component
	this.components = [];
	for (var i = 0; i < this.data.length; i++) {
		
		var components = JMVC_Parser.parse(DOMObject);
		for (var j = 0; j < components.length; j++) {
			components[j].item = this.data[i];
		}
		this.components = this.components.concat(components);
		var clone = DOMObject.cloneNode(true);
		var newDOMObject = JMVC_Renderer.render(components, clone);	
		itemHtml = type=='html' ? newDOMObject.innerHTML : XMLUtil.XMLToString(newDOMObject,'bodyOnly');
		
		// render anything in the itemRenderer block that wasn't covered by the component.render() inside JMVC_Renderer.render()
		//itemHtml = Template.render({template:itemHtml,item:this.data[i]});
		var _this = this;
		_this.item = this.data[i];
		itemHtml = itemHtml.replace( /{([^}]*)}/gi , function(entireMatch, strToEval) {
			return Template.eval(strToEval, _this);
		});
		
		// append
		this.repeatedHtml += itemHtml;
	}
	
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

/*
JMVC_Button.prototype.handleClick = function(event) {
	var onclick = eval(this.click);
	if (typeof(onclick)=='function') onclick.call(this,event);
}
*/