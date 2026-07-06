JMVC_Parser = {};
	
JMVC_Parser._componentTagNames = [ 'Button', 'DataRepeater', 'ItemRenderer', 'AnimalView' ];

JMVC_Parser.parse = function(DOMObject) {
	//fif (!evalContext) evalContext = window;
	
	var workingDOMObject;
	if (DOMObject.nodeName=='#document')
		workingDOMObject = DOMObject;
	else
		workingDOMObject = DOMObject.cloneNode(true);
	
	var tags;
	var tags = workingDOMObject.getElementsByTagName('itemRenderer');
	var itemRenderers = [];
	for (var i = tags.length-1; i >= 0; i--) {
		var tag = tags[i]; // we'll be deleting attributes and nodes, so let's make a copy instead of updating the real DOM				
		var ir = JMVC_Parser.parseNode(tag,{compPrototype:JMVC_ItemRenderer.prototype, compConstructor:JMVC_ItemRenderer});
		if (ir) itemRenderers.push(ir);
		//ir._itemRendererTag = Math.random()*999999999;
		tag.parentNode.setAttribute('itemRendererId',ir.id);
		tag.parentNode.removeChild(tag);
	}
	
	tags = workingDOMObject.getElementsByTagName('*');
	var components = [];
	for (var i = tags.length-1; i >= 0; i--) {
		var tag = tags[i].cloneNode(true); // we'll be deleting attributes and nodes, so let's make a copy instead of updating the real DOM		
		var compObj = JMVC_Parser.findComponent(tag);
		if (!compObj) continue;
		var component = JMVC_Parser.parseNode(tag,compObj,itemRenderers);		
		if (component) {
			//component.evalContext = evalContext;
			components.push(component);
		}
	}
	
	return components;
}

JMVC_Parser.findComponent = function(tag) {
	var compLibrary = JMVC_JVML.getComponentLibrary();
		
	// find component matching the tagName
	var compConstructor = null;
	var compPrototype = null;
	for (var j = 0; j < compLibrary.length; j++) {
		if (compLibrary[j].prototype.tagName.toUpperCase()==tag.tagName.toUpperCase()) {
			compConstructor = compLibrary[j];
			compPrototype = compLibrary[j].prototype;
			break;
		}
	}
	if (compPrototype==null) {			
		verbose('JMVC_Parser > parse > could not find component for tag "'+tag.tagName+'". Tag is assumed to be HTML, not a JMVC_Component.');
		return;
	}
	return { compPrototype:compPrototype, compConstructor:compConstructor };
}

JMVC_Parser.parseNode = function(tag,compObj,itemRenderers) {
	var compPrototype = compObj.compPrototype;
	var compConstructor = compObj.compConstructor;
	
	// find all expected attributes
	var attributes = {};
	for (var j in compPrototype) {
		// skip methods
		if (typeof(compPrototype[j])=='function') continue;
		
		// find attributes
		if (tag.getAttribute(j)) {
			attributes[j] = tag.getAttribute(j);
		}
		
		// find childNodes
		//  -- when found, remove from innerHTML, so later we can get the real innerHTML
		for (var k = 0; k < tag.childNodes.length; k++) {
			if (tag.childNodes[k].tagName&&tag.childNodes[k].tagName.toUpperCase()==j.toUpperCase()) {
				attributes[j] = tag.childNodes[k].innerHTML;
				tag.childNodes[k].parentNode.removeChild(tag.childNodes[k]);
			}
		}
	}
	
	// sanity check
	if (!attributes.id) {
		attributes.id = generateUniqueId(tag.tagName);
		tag.setAttribute('id',attributes.id);
		/*error('JMVC_Parser > parse > the following tag has no "id" attribute. It will not be rendered!');
		error(tag);
		return;*/
	}
	
	// pass unexpected attributes through to html
	var htmlAttributes = {};
	for (var j = 0; j < tag.attributes.length; j++) {
		if (!attributes.hasKey(tag.attributes[j].name))
			htmlAttributes[tag.attributes[j].name] = tag.attributes[j].value;
	}
	
	// instantiate component and add to collection
	var component = new compConstructor(attributes);
	component.htmlAttributes = htmlAttributes;
	component.innerHTML = tag.innerHTML;
	
	// temp!
	component.tag = tag.cloneNode(true);
	
	// to do: add parent, children
	
	// itemRendererId? if so, find IR
	if (attributes['itemRendererId']) {
		for (var j = 0; j < itemRenderers.length; j++) {
			if (itemRenderers[j].id == attributes['itemRendererId']) {
				component.itemRenderer = itemRenderers[j];
				break;
			}
		}
		if (!component.itemRenderer) error('JMVC_Parser > parseNode > could not find itemRenderer with id "'+attributes['itemRendererId']+'" for component "'+component.tagName+'#'+component.id+'".');
	}
	
	return component;
}

_uniqueIds = {};
function generateUniqueId(tagName) {
	if (typeof(_uniqueIds[tagName])=='undefined') {
		_uniqueIds[tagName] = 0;
	} else {
		_uniqueIds[tagName]++;
	}
	return tagName+_uniqueIds[tagName];
}