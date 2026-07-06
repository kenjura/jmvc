function Character() {
	// represents a Character
	// note: rule calculations, such as total bonus to a skill, are determined elsewhere (such as the System and Rule classes)
	// this represents only the attributes of a specific character, and allows for the underlying rules to change
	// for a construction example, see CharacterProxy.createDemoCharacter
	
	this.name;
	this.levels;			// array of CharacterLevel objects, in order (index 0 = pre-level 1, index 1 = level 1, etc)
	this.attributes;		// array of Attribute objects	
	this.skills;			// array of Skill objects
	this.feats;			// array of Feat objects
		
	this.system;		// instance of System
	
}
Character.prototype = {
    get maxHP(){ return this.calculateMaxHitPoints() },
    get levelString() { return this.getClassLevelString() },
    get level() { return this.levels.length; },
    get statPoints() { return this.getStatPoints(); }
};

Character.prototype.getStatPoints = function() {
	var points = 0;
	points += this.getAttribute('Strength','name').getValue('score');
	points += this.getAttribute('Dexterity','name').getValue('score');
	points += this.getAttribute('Constitution','name').getValue('score');
	points += this.getAttribute('Intelligence','name').getValue('score');
	points += this.getAttribute('Wisdom','name').getValue('score');
	points += this.getAttribute('Charisma','name').getValue('score');
	return points-60;
}

Character.prototype.calculateMaxHitPoints = function() {	
	var hp = 0;	
	for (var i = 0; i < this.levels.length; i++) {
		if (i==0) continue;
		var cls = this.system.getTrait(this.levels[i].className,'class','name',this.system);
		if (i==1) hp += Number(cls.HPLevel1);
		else hp += Number(cls.HPPerLevel);
		hp += this.getAttribute('Constitution','name').value;
	}
	
	return hp;
}

Character.prototype.addFeat = function(featName) {
	var feat = mergeObjects(new Feat(),this.system.getFeat(featName));
	feat.id = 'feat'+Math.floor(Math.random()*999999999);
	this.feats.push(feat);
}
Character.prototype.deleteFeat = function(featID) {
	for (var i = 0; i < this.feats.length; i++) {
		if (this.feats[i].id==featID) this.feats.splice(i,1);
	}
}

Character.prototype.getAttribute = function(nameOrAlias, searchBy) { return this.getTrait(nameOrAlias, 'attribute', searchBy, this.system); }
Character.prototype.getClass = function(nameOrAlias, searchBy) { return this.getTrait(nameOrAlias, 'class', searchBy, this.system); }
Character.prototype.getFeat = function(nameOrAlias, searchBy) { return this.getTrait(nameOrAlias, 'feat', searchBy, this.system); }
Character.prototype.getSkill = function(nameOrAlias, searchBy) { return this.getTrait(nameOrAlias, 'skill', searchBy, this.system); }
Character.prototype.getTrait = function(name, traitType, searchBy, system) {
	// gets an attribute that the character possesses, by attributeNameOrAlias
	// REQUIRED ARGUMENTS:
	//   name: string. Name or alias of trait.
	// OPTIONAL ARGUMENTS:
	//   traitType: string as ('attribute'|'skill'|'class'|etc...). If null, searches all traits (performance hit).
	//   searchBy: string as ('name'|'nameOrAlias'|'alias'). This helps shorten search times and improve performance.
	//   system: instance of System. 
	if (traitType==null) traitType = 'trait';
	if (searchBy==null) searchBy = 'nameOrAlias';
	if (system==null) system = Application.system;
	
	var haystack;
	switch(traitType) {
		case 'attribute': 
			haystack = this.attributes;
			break
		case 'feat': 
			haystack = this.feats;
			break;
		case 'skill': 
			haystack = this.skills;
			break;
		default:
		case 'trait': 
			haystack = this.attributes.concat(this.feats).concat(this.skills);
			break;
	}
	
	if (searchBy=='name' || searchBy=='nameOrAlias') {
		for (var i = 0; i < haystack.length; i++) {
			if (!haystack[i] || !haystack[i].name) continue;
			if (haystack[i].name.toLowerCase()==name.toLowerCase()) return haystack[i];
		}	
	}
	if (searchBy=='alias' || searchBy=='nameOrAlias') {
		for (var i = 0; i < haystack.length; i++) {
			if (!haystack[i].aliases) continue;
			var aliases = haystack[i].aliases.split(',');
			for (var j = 0; j < aliases.length; j++) {
				if (aliases[j].toLowerCase()==name.toLowerCase()) return haystack[i];		
			}
		}
	}
}


Character.prototype.getLevels = function() {	
	var ret = [];
	for (var i = 0; i < this._levels.length; i++) {
		if (i==0) continue;
		ret.push(this._levels[i]);
	}
	return ret;	
}
Character.prototype.getClassLevelString = function() {
	
	var classes = [];
	for (var i = 0; i < this.levels.length; i++) {
		var exists = false;
		for (var j = 0; j < classes.length; j++) {
			if (classes[j].name==this.levels[i].className) { classes[j].count++; exists = true; }
		}
		if (!exists) classes.push( { name:this.levels[i].className, count:1 } );
	}
	
	var str = '';
	for (var i = 0; i < classes.length; i++) {
		str += classes[i].name + ' ' + classes[i].count + ' ';
	}
	
	return str;
}

function CharacterLevel(_level, _className, _featsTaken, _talentsLearned, _powersLearned) {
	// represents a single level worth of decisions by a player for their character
	// for example, a 5th-level character has 5 CharacterLevels
	// at 4th level, he learned Power Attack, gained a +1 Str stat add, and added 1 rank to his Climb skill
	
	this.level = _level;				// int; the overall level at which this package was gained
	this.className = _className;		// string
	//this.skillsTaken;	// 3e concept, unused
	this.featsTaken = _featsTaken;		// array of strings
	this.talentsLearned = _talentsLearned;	// array of strings
	this.powersLearned = _powersLearned;	// array of strings
}

