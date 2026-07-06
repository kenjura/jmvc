function JMVC_Application() {
}

JMVC_Application.isInComponentLibrary = true;
JMVC_Application.prototype = new JMVC_Component();
JMVC_Application.prototype.tagName = 'Application';
JMVC_Application.prototype.className = 'JMVC_Application';
JMVC_Application.prototype.canHaveChildren = true;