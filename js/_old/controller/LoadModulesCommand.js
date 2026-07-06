var LoadModulesCommand = {};

LoadModulesCommand.execute = function() {		
	var characterView = new CharacterView({id:'CharacterViewMain'});
	Application.currentCharacterView = characterView;
	Application.modules.push(characterView);
	
	var characterTabBar = new TabBar({id:'CharacterTabBar',target:document.getElementById('charactersTabBar')});
	Application.modules.push(characterTabBar);
}