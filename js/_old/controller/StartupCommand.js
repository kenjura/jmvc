var StartupCommand = {};
StartupCommand.execute = function() {
	verbose('StartupCommand > execute > begin.');
		
	LoadConfigCommand.execute();
	
	LoadModulesCommand.execute();
	
	PopupMediator.registerPopups();
	
	/* POC test code area */
	Application.system = SystemProxy.getSystem();
	
	Application.characters.push(CharacterProxy.createDemoCharacter());
	Application.currentCharacter = Application.characters[0];
	Application.currentCharacterView.character = Application.currentCharacter;
	
	Application.getModule('CharacterTabBar').dataSource = Application.characters;
	Application.getModule('CharacterTabBar').dataField = 'name';

	// render all starting modules and components
	for (var i in Application.modules) {
		Application.modules[i].render();
	}
	
	/* End POC test code area */
}