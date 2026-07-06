SystemProxy = {};

SystemProxy.getSystem = function() {
	var system = new System();
	
	// get attributes
	system.attributes = ExcelProvider.getSheet('Attributes');
	for (var attr in system.attributes) { attr.baseValue = 0 };
	
	// get skills
	system.skills = ExcelProvider.getSheet('Skills');
	for (var skill in system.attributes) { skill.baseValue = 0 };
	
	// get classes
	system.classes = ExcelProvider.getSheet('Classes');
	
	// get feats
	system.feats = ExcelProvider.getSheet('Feats');
	
	return system;
}

SystemProxy.getTrait = function(name, traitType, searchBy, system) {
	warning('SystemProxy > getTrait > deprecated! Use System.getTrait instead');
	if (traitType==null) traitType = 'trait';
	if (searchBy==null) searchBy = 'nameOrAlias';
	if (system==null) system = Application.system;
	
	var haystack;
	switch(traitType) {
		case 'attribute': 
			haystack = system.attributes;
			break
		case 'skill': 
			haystack = system.skills;
			break;
		case 'class': 
			haystack = system.classes;
			break;
		case 'feat': 
			haystack = system.feats;
			break;
		default:
		case 'trait': 
			haystack = system.attributes.concat(system.skills).concat(system.classes).concat(system.feats);
			break;
	}
	
	if (searchBy=='name' || searchBy=='nameOrAlias') {
		for (var i = 0; i < haystack.length; i++) {
			if (haystack[i].name.toLowerCase()==name.toLowerCase()) return haystack[i];
		}	
	}
	if (searchBy=='alias' || searchBy=='nameOrAlias') {
		for (var i = 0; i < haystack.length; i++) {
			var aliases = haystack[i].aliases.split(',');
			for (var j = 0; j < aliases.length; j++) {
				if (aliases[j].toLowerCase()==name.toLowerCase()) return haystack[i];		
			}
		}
	}
}



SystemProxy.getAttributeList = function(system, character) {
	// accepts an optional Character object, to test if certain attributes are allowed (???)
	// otherwise, returns all attributes
	
	if (system==null) system = Application.system;
	
	return system.attributes;
}

SystemProxy.getSkillList = function(system, character) {
	// accepts an optional Character object, to test if certain skills are allowed (???)
	// otherwise, returns all attributes
	
	if (system==null) system = Application.system;
	
	return system.skills;
}

SystemProxy.getClassList = function(system, character) {
	// accepts an optional Character object, to test if certain skills are allowed (???)
	// otherwise, returns all attributes
	
	if (system==null) system = Application.system;
	
	return system.classes;
}