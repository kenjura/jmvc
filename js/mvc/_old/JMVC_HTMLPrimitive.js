if (typeof(jmvcComponentDependencyCheck)=='undefined') {
	alert('JVMC FATAL ERROR: JMVC_Component.js must be included BEFORE JMVC_HTMLPrimitive.js!');
}

function JMVC_HTMLPrimitive() {
	
}

JMVC_HTMLPrimitive.prototype = new JMVC_Component();
JMVC_HTMLPrimitive.prototype.tagName = '';
JMVC_HTMLPrimitive.prototype.className = 'JMVC_HTMLPrimitive';