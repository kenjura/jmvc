// traceLevel 0 = no trace messages
// traceLevel 1 = errors
// traceLevel 2 = errors, warnings
// traceLevel 3 = errors, warnings, info
// traceLevel 4 = errors, warnings, info, verbose
// traceLevel 5 = errors, warnings, info, SUPER verbose

var traceLevel = 4;
if ('localStorage' in window && window['localStorage'] !== null) {
	var storedTraceLevel = localStorage.getItem('traceLevel');
	if (storedTraceLevel != undefined) traceLevel = storedTraceLevel;
}
function setTraceLevel(level) {
	try { localStorage.setItem('traceLevel',level); }
	catch(e) {}
}

var ieCache = '';
if (typeof(console)=='undefined') {
	console = {};
	console.log = function(str) {
		ieCache += str + '<br/>';
		if (document.getElementById('consoleDisplay')==null) {			
			var consoleDisplay = document.createElement('div');
			consoleDisplay.id = 'consoleDisplay';
			consoleDisplay.style.position = 'fixed';
			consoleDisplay.style.top = '0';
			consoleDisplay.style.right = '0';
			consoleDisplay.style.backgroundColor = 'black';
			consoleDisplay.style.color = 'white';
			consoleDisplay.style.maxHeight = '100%';
			consoleDisplay.style.overflow = 'auto';
			document.body.appendChild(consoleDisplay);
		}
		document.getElementById('consoleDisplay').innerHTML = ieCache;
	}
	console.error = console.log;
	console.warn = console.log;
	console.info = console.log;
}


function trace(str) {
	warn("What is this, ActionScript? Don't use trace(). Use info(), warn(), and error().");
	if (!console) return;
	console.log(str);
}
function error(str) {
	if (traceLevel < 1) return;
	if (!console) return;
	if (console.error) console.error(str);
}
function warning(str) { return warn(str); }
function warn(str) {
	if (traceLevel < 2) return;
	if (!console) return;
	if (console.warn) console.warn(str);
}
function info(str) {
	if (traceLevel < 3) return;
	if (console==null) return;
	if (console.info) console.info(str);
}
function verbose(str) {
	if (traceLevel < 4) return;
	if (!console) return;
	if (console.info) console.info(str);
}
function superVerbose(str) {
	if (traceLevel < 5) return;
	if (!console) return;
	if (console.info) console.info(str);
}
function die(str) {
	throw new Error(str);
}

// ****************************************************************************
// ********************************** Utilities ********************************
// ****************************************************************************	
function g(id) { return document.getElementById(id); };
function gv(id,defaultValue) { return getValue(id,defaultValue); };
function getValue(id,defaultValue) {
	var node = g(id);
	if (node==null) return defaultValue!=null ? defaultValue : '';
	switch (element.tagName) {
		case 'DIV': case 'P': case 'SPAN': case 'TEXTAREA':	
			return element.innerHTML;
		case 'INPUT': case 'SELECT':
			return element.value;
		default:
			warn('getValue > failed to anticipate tagName "'+element.tagName+'".');
			return defaultValue;
	};
};		
function sv(target, value) {  return setValue(target, value); };
function setValue(target, value) {
	if (typeof(target)=='string') target = g(target);			
	if (target != null) {
		switch (target.tagName) {
			case 'DIV': case 'P': case 'SPAN': case 'TEXTAREA': case 'TD': case 'TH':
				target.innerHTML = value;
				break;
			case 'INPUT': case 'SELECT':
				target.value = value;
				break;
			default:
				error('setValue > failed to anticipate tagName "'+target.tagName+'".');
				return;
		}
	} else {
		warn('setValue > could not set value for "'+id+'" as the element was null.');
	};
};
function addClass(node, className) {
	if (node.className=='') node.className = className;
	else node.className += ' '+className;
};
function removeClass(node, className) {
	node.className = node.className.replace( className, '' );
	node.className = node.className.trim();
};
function q(selector, node) { return query(selector, node); };
function qs(selector, node) { return querySingle(selector, node); };
function querySingle(selector, node) { var r = query(selector, node); if (r.length>0) return r[0]; else return null; }
function query(selector, node) {
	if (typeof(selector)=='undefined'||selector==null) return null;
	if (node==null) node=document;
	
	var nsResolver = function(prefix) {
		switch(prefix) {
			case 'core': return 'http://www.diluvian.net/jmvc';
			case 'app': return 'js/app';
			default: die('unknown namespace prefix "'+prefix+'"');
		};
	};
	
	var resultLinks = node.evaluate( selector, node, nsResolver, XPathResult.ORDERED_NODE_ITERATOR_TYPE, null );
	var i=0;
	var ret = [];
	var node = resultLinks.iterateNext();
	if (node) ret.push(node);
	while(node) {
		node = resultLinks.iterateNext();
		if (node) ret.push(node);
	}
	/*
	for( var i = 0; resultLinks.snapshotItem(i) != null; i++ ){
		ret.push(resultLinks.snapshotItem(i));
	};*/
	return ret;
};
Array.prototype.contains = function(obj) {
	for (var i = 0; i < this.length; i++) {
		if (this[i]==obj) return true;
	}
	return false;
}
Object.prototype.hasKey = function(val) {
	return val in this;
	for (var i in this) {
		if (i==val) return true;
	}
	return false;
}



var XMLUtil = {};
XMLUtil.getXML = function(xmlString) {
	if (typeof(xmlString)=='undefined'||xmlString==null) return null;
	var xmlDoc = null;
	if (window.DOMParser) {
		var parser = new DOMParser ();
		xmlDoc = parser.parseFromString (xmlString, "text/xml");
	} else if (window.ActiveXObject) {
		xmlDoc = new ActiveXObject ("Microsoft.XMLDOM");
		xmlDoc.async = false;
		xmlDoc.loadXML (xmlString);
	}
	return xmlDoc;
};
XMLUtil.XMLToString = function (oXML,option) {
	// option:String.  optional. valid values = [ 'bodyOnly' ];
	
	if (oXML==null) return '';
	
	var xml = oXML;
	if (option=='bodyOnly') {
		/* can't create documentFragments without a body...
		var fragment = oXML.createDocumentFragment();
		var nodes = oXML.documentElement.childNodes;
		for (var i = 0; i < nodes.length; i++) {
			fragment.appendChild(nodes[i].cloneNode(true));
		}
		xml = fragment;
		*/
		if (window.ActiveXObject) {
			return xml.xml;
		} else {
			var nodes = oXML.nodeType == Node.DOCUMENT_NODE  ? oXML.documentElement.childNodes : oXML.childNodes;
			var str = '';
			var serializer = new XMLSerializer();
			for (var i = 0; i < nodes.length; i++) {
				str += serializer.serializeToString(nodes[i]);
			}
			return str;
		}	
	} else {	
		if (window.ActiveXObject) {
			return xml.xml;
		} else {
			return (new XMLSerializer()).serializeToString(xml);
		}		
	}
}
XMLUtil.insertAdjacentXML = function(xmlString, doc, element, method) {
	// simulates element.insertAdjacentXML in HTML-specific DOM
	// method:String. 'afterEnd', etc...  not yet implemented
	
	var virtualFragment = XMLUtil.convertRawXmlToDocument(xmlString);
	XMLUtil.insertDocumentFragmentIntoDocument(virtualFragment, doc, 'replace', element);
}
XMLUtil.convertRawXmlToDocument = function (xmlString) {
	xmlString = '<DocumentFragment>'+xmlString+'</DocumentFragment>';
	var xml = XMLUtil.getXML(xmlString);
	return xml;
}
XMLUtil.insertDocumentFragmentIntoDocument = function (virtualFragment,doc,method,target) {
	// fragment: a virtual document fragment created by convertRawXmlToDocument()
	// doc: an actual DOM document (HTML, XML, whatevs; let's avoid HTML-specific methods)
	// method:String. How to insert it. See switch statement.
	// target:Element. Optional. Used by some methods.
	
	// ****!!!!!!
	// this method would make a lot more sense if...
	//  -- it were called insertNodesIntoDocument
	//  -- the first parameter is an array of nodes (or maybe even a variant; we switch on the various node types, nodelist, etc)
	//  -- insertAdjacentXML would pull the childNodes from the virtualFragment
	
	
	var nodes = virtualFragment.documentElement.childNodes;
	var fragment = doc.createDocumentFragment();
	for (var i = 0; i < nodes.length; i++) {
		fragment.appendChild(nodes[i]);
	}
	var de = doc.documentElement;
	
	switch (method) {
		case 'append':
			// append to end of document
			// not yet implemented
			break;
		case 'replace':
			// replace target
		default:
			target.parentNode.replaceChild(fragment, target);
		/*
			de.insertBefore(fragment, target);
			de.removeChild(target);
		*/
	}
}
XMLUtil.findNodeByNameAndIDRecursively = function(name, id, xml) {
	info('looking for name='+name+', id='+id);
	if (xml.nodeName==name&&XMLUtil.getAttribute('id',xml)==id) return xml;
	else info('failed: name='+xml.nodeName+', id='+XMLUtil.getAttribute('id',xml));
	for (var j = 0; j < xml.childNodes.length; j++) {
		if (xml.childNodes[j].nodeName==name&&XMLUtil.getAttribute('id',xml.childNodes[j])==id) return xml.childNodes[j];
		else info('failed: name='+xml.childNodes[j].nodeName+', id='+XMLUtil.getAttribute('id',xml.childNodes[j]));
		
		if (xml.childNodes[j].childNodes.length>0) {
			var ret = XMLUtil.findNodeByNameAndIDRecursively(name,id,xml.childNodes[j]);
			if (ret) return ret;
		}
	}
}
XMLUtil.getAttribute = function(name,xml) {
	if (!xml.attributes) return;
	for (var i = 0; i < xml.attributes.length; i++) {
		if (xml.attributes[i].nodeName==name) return xml.attributes[i].nodeValue;
	}
}