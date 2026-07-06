JMVC_JLEX = {};

var foo;
	
JMVC_JLEX._componentLibrary = [];
JMVC_JLEX.getComponentLibrary = function() {
	if (JMVC_JLEX._componentLibrary.length>0) return JMVC_JLEX._componentLibrary;
	for (var i in window) {
		try { if (window[i].prototype instanceof JMVC_Component) JMVC_JLEX._componentLibrary.push(window[i]); }
		catch (e) { /*warn('not happening for "'+i+'"');*/ };
		/*
		if(window[i] != null && window[i].prototype && window[i].prototype instanceof JMVC_Component)
			JMVC_JLEX._componentLibrary.push(window[i]);
		*/
	}
	return JMVC_JLEX._componentLibrary;
}

JMVC_JLEX.parse = function(DOMObject) {
	// how it ought to work
	//  -- pass 1: find all components, instantiate, establish relationships
	//  -- -- loop through DOM. for each component, instantiate. use DOM to determine relationships. reflect relationships through parent and child modeling.
	//  -- pass 2: re-find all components, render in proper order according to depth
	//  -- -- loop through DOM. match elements by id. render according to component behavior.

	

	
	// cycle through all components, looking for instances of their tagName in the document
	var tagName;
	var args;
	var node;
	var component;
	var componentPrototype;
	for (var i = 0; i < JMVC_JLEX.getComponentLibrary().length; i++) {
		componentPrototype = JMVC_JLEX.getComponentLibrary()[i];
		
		// search for instances of the tagName
		tagName = componentPrototype.prototype.tagName;
		if (!tagName||tagName==''||typeof(tagName)=='undefined') {warn('no tagName for componentPrototype!'); warn(componentPrototype);}
		var tags = document.getElementsByTagName(tagName);
		
		for (var j = 0; j < tags.length; j++) {
			node = tags[j];
			
			// assign attributes from HTML node
			args = [];
			if (node.attributes) {
				for (var i = 0; i < node.attributes.length; i++) {
					var nodeValue = node.attributes[i].value;
					// evaluate inline expressions
					//  -- TBD
					// evaluate complete expressions
					if (nodeValue.substr(0,1)=='{'&&nodeValue.substr(-1,1)=='}') {
						var evalStr = nodeValue.substr(1,nodeValue.length-2);			
						nodeValue = eval(evalStr);
					}
					// to do
					//  -- databound epxressions should be stored with the original string
					//  -- and re-evaluated on change
					args[node.attributes[i].name] = nodeValue;
				}
			}
			
			// create component
			component = new componentPrototype(args);
			
			// render
			node.insertAdjacentHTML('afterEnd',component.render(node.innerHTML));
			node.parentNode.removeChild(node);
		}
	}
}

JMVC_JLEX.parseOld = function(DOMObject) {
	
	var components = [];
	
	var scriptTags = DOMObject.getElementsByTagName('script');

	for (var i = 0; i < scriptTags.length; i++) {
		if (scriptTags[i].getAttribute('type') != 'text/jlex') continue;
		verbose('JMVC_JLEX > parse > parsing script tag #'+i+'...');
		
		var xmlString = scriptTags[i].innerHTML;
		var xml = XMLUtil.getXML(xmlString);
		
		context.nodes = JMVC_JLEX.parseNode(xml);
		
		var app = null;
		for (var j = 0; j < context.nodes.tags.length; j++) {
			if (context.nodes.tags[0] instanceof JMVC_Application) app = context.nodes.tags[0];
		}
		if (app==null) die('JMVC_JLEX > no Application found.');
		
		var html = app.render();
		document.body.innerHTML = html; // to-do: actually, just replace the script tag with this
/*		
		var childNodes = xml.childNodes;
		for (var j = 0; j < childNodes.length; j++) {
			foo = JMVC_JLEX.parseNode(childNodes[j]);
			info(foo);
		}
		*/
	}
}

var context = {};
JMVC_JLEX.parser_componentStack = [];
JMVC_JLEX.parseNode = function(node) {
	//info(JMVC_JLEX.getComponentLibrary());
	var prefix = node.prefix;
	var name = node.nodeName.replace( node.prefix+':' , '' );
	var componentPrototype = null;
	var obj;
	for (var i = 0; i < JMVC_JLEX.getComponentLibrary().length; i++) {
		obj = JMVC_JLEX.getComponentLibrary()[i];
		if (obj.prototype.tagName==name||obj.name==name||obj.toString().indexOf('function '+name)>-1) {
			componentPrototype = JMVC_JLEX.getComponentLibrary()[i];
			break;
		} else {
			//verbose('tagName "'+obj.tagName+'" != "'+name+'"');
		}
	}
	var isComponent = componentPrototype != null;
	verbose('Found tag "'+name+'". ComponentPrototype to follow...');
	verbose(componentPrototype);
	
	// create component
	var component;
	if (isComponent) {
		component = new componentPrototype();
		component.parent = JMVC_JLEX.parser_componentStack[JMVC_JLEX.parser_componentStack.length-1];
		if (component.parent) 
			component.parent.components.push(component);
		JMVC_JLEX.parser_componentStack.push(component);
	} else {
		component = new JMVC_HTMLPrimitive();
		component.DOMNode = node;
	}
	
	// get attributes
	if (node.attributes) {
		for (var i = 0; i < node.attributes.length; i++) {
			component[node.attributes[i].name] = node.attributes[i].value;
		}
	}
	
	// get child components
	var childNodes = node.childNodes;
	component.components = [];
	component.tags = [];
	var obj;
	for (var j = 0; j < childNodes.length; j++) {
		obj = JMVC_JLEX.parseNode(childNodes[j]);
		component.tags.push(obj);
	}
	
	// set inner and outer XML  // to-do: only render innerXML, then slap outerXML around it; half as much processing
	component.innerXML2 = JMVC_JLEX.renderNodeToXML(node,true);
	//info ('component '+node.nodeName+'#'+(node.attributes?node.attributes.length>0?node.attributes[0].nodeValue:'':'')+' innerXML set to: '+component.innerXML2);
	component.outerXML = XMLUtil.XMLToString(node); //JMVC_JLEX.renderNodeToXML(node);
	
	// tagName
	component.nodeName = node.nodeName;
	
	if (isComponent) JMVC_JLEX.parser_componentStack.pop();
	return component;
}

JMVC_JLEX.renderNodeToXML = function(node,innerXML) {
	if (node.nodeName=='#document') return;
	if (node.nodeName=='#text') return node.textContent;
	
	var str = '';
	if (!innerXML) {
		str += '<'+node.nodeName;
		if (node.prefix&&node.prefix != '') str += ' xmlns:'+node.prefix+'="'+getNamespaceString(node.prefix)+'"';
		for (var i = 0; i < node.attributes.length; i++) {
			str += ' ' + node.attributes[i].name + '="' + node.attributes[i].value + '"';
		}
		str += '>';
	}
	for (var i = 0; i < node.childNodes.length; i++) {
		str += JMVC_JLEX.renderNodeToXML(node.childNodes[i]);
	}
	if (!innerXML) str += '</'+node.nodeName+'>';
	return str;
}

function getNamespaceString(prefix) {
	switch (prefix) {
		case 'core': return 'http://www.diluvian.net/jmvc';
		case 'app': return 'js/app';
	}
}