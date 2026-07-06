var CharacterProxy = {};

CharacterProxy.createNewCharacter = function() {
	var character = new Character();
	//character.level = 0;
	character.skills = [];
	character.levels = [ null ];
	character.levels.push();
	
	return character;
}

CharacterProxy.createDemoCharacter = function() {
	// do not delete; referenced by Character.js
	
	var character = new Character();
	
	character.name = 'Demo character';
	character.system = Application.system;
	
	character.levels = [ ];
	character.levels.push( new CharacterLevel( 1, 'Jedi' , [ 'Power Attack' ] , [ 'Deflect'] , [ 'Force Push' ] ));
	character.levels.push( new CharacterLevel( 2, 'Scout' , [ 'Dodge' ] , [ 'Block'] , [ 'Power A' ] ));
	character.levels.push( new CharacterLevel( 3, 'Jedi' , [ 'Mobility' ] , [ 'Talent A'] , [ 'Power B' ] ));
	character.levels.push( new CharacterLevel( 4, 'Scout' , [ 'Spring Attack' ] , [ 'Talent B'] , [ 'Power C' ] ));
	character.levels.push( new CharacterLevel( 5, 'Jedi' , [ ] , [ 'Deflect'] , [ 'Talent C' ] ));
	
	character.trainedSkills = [ 'Acrobatics' , 'Endurance' , 'Initiative' , 'Mechanics' , 'Pilot' ];
	
	character.attributes = [];
	for (var i = 0; i < Application.system.attributes.length; i++) {
		var attr = mergeObjects(new Attribute(),Application.system.attributes[i]);
		attr.baseValue = 0;
		attr.character = character;
		attr.system = Application.system;
		character.attributes.push(attr);
	}
	
	character.skills = [];
	for (var i = 0; i < Application.system.skills.length; i++) {
		var skill = mergeObjects(new Skill(),Application.system.skills[i]);
		skill.baseValue = 0;
		skill.trained = false;
		skill.character = character;
		skill.system = Application.system;
		character.skills.push(skill);
	}
	
	character.feats = [];
	character.feats.push( mergeObjects(new Feat(),character.system.getFeat('Armor Proficiency (light)','name')) );
	character.feats[character.feats.length-1].id = 'featPre1';
	
	// mock data
	character.getAttribute('Strength').baseValue = 12;
	character.getAttribute('Dexterity').baseValue = 18;
	character.getAttribute('Constitution').baseValue = 12;
	character.getAttribute('Intelligence').baseValue = 18;
	character.getAttribute('Wisdom').baseValue = 8;
	character.getAttribute('Charisma').baseValue = 15;
	character.getSkill('Mechanics').trained = true;
	
	return character;
}

CharacterProxy.addClassLevels = function(className,numberOfLevels,character,system) {
	if (system==null) system = Application.system;
	
	for (var i = 0; i < numberOfLevels; i++) {
		character.levels.push( new CharacterLevel( character.levels.length+1, className , [] , [] , [] ));	
	}
}

CharacterProxy.deleteLevel = function(level,character,system) {
	if (system==null) system = Application.system;
	
	character.levels.splice(level-1,1);
	//character.level--;
	
	for (var i = 0; i < character.levels.length; i++) {
		//if (i==0) continue;
		character.levels[i].level = i+1;
	}
}





