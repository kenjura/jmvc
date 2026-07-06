var Application = {};

Application.config;		// to be populated by LoadConfigCommand

Application.modules = [];
Application.currentMapView;
Application.currentCharacterView;
	
Application.characters = [];
Application.currentCharacter;

Application.system;
	
Application.getModule = function(id) {
	for (var i in Application.modules) {
		if (Application.modules[i] && Application.modules[i].id == id) return Application.modules[i];
	}
}