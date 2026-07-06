JMVC_JVML = {};
	
JMVC_JVML._componentLibrary = [];
JMVC_JVML.getComponentLibrary = function() {
	if (JMVC_JVML._componentLibrary.length>0) return JMVC_JVML._componentLibrary;
	for (var i in window) {
		if (window[i]==undefined) continue;
		try {
			// why is this in a try block? because Firefox has a stick up it's ass. certain globals, like window.globalStorage, throw a securityError if you try to access anything in them
			if (window[i].isInComponentLibrary) {
				JMVC_JVML._componentLibrary.push(window[i]);
			} else {
				try { 
					if (window[i].prototype instanceof JMVC_Component) {
						JMVC_JVML._componentLibrary.push(window[i]);
						warn('JMVC_JVML > getComponentLibrary > found component "'+i+'", but isInComponentLibrary was not set! It should be! Had to find it the old-fashioned way...');
					}
				}		
				catch (e) { /*warn('not happening for "'+i+'"');*/ };
			}
		} catch(e) {}
		
		/*
		if(window[i] != null && window[i].prototype && window[i].prototype instanceof JMVC_Component)
			JMVC_JVML._componentLibrary.push(window[i]);
		*/
	}
	return JMVC_JVML._componentLibrary;
}

var c;

JMVC_JVML.parseAndRenderDocument = function() {
	var components = JMVC_Parser.parse(document.body);
	c = components;
	JMVC_Renderer.render(components, document.body);	
}