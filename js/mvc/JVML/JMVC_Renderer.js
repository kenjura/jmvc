JMVC_Renderer = {};
	
JMVC_Renderer.render = function(components, DOMObject) {
	// components: array of JMVC components
	// DOMObject: element, fragment, etc
	
	
	// MAJOR to-do...iterate through components, not all tags in DOM!
	
	var tags = DOMObject.getElementsByTagName('*');
	for (var i = tags.length-1; i >= 0; i--) {
		var tag = tags[i]; // in a future version, may do all parsing on DOM copy, then update DOM in one big innerHTML update to make things faster
		
		// find component matching the tagName and ID
		var component = null;
		for (var j = 0; j < components.length; j++) {
			if (components[j].tagName.toUpperCase()==tag.tagName.toUpperCase()&&(components[j].id==tag.id||!tag.id)) {
				component = components[j];
				break;
			}
		}
		if (component==null) {
			verbose('JMVC_Renderer > render > could not find component for tag "'+tag.tagName+'#'+tag.id+'". Tag is assumed to be HTML.');
			continue;
		}
		
		// render component to new node
		var newNodeHTML = component.render();
		
		// insert new node into DOM, remove old node
		if (tag.insertAdjacentHTML) {
			tag.insertAdjacentHTML('afterEnd',newNodeHTML);
			tag.parentNode.removeChild(tag);
		} else
			XMLUtil.insertAdjacentXML(newNodeHTML, tag.ownerDocument, tag, 'afterEnd');
		
		component.creationComplete();
	}
	
	return DOMObject;
}
