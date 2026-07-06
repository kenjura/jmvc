function System() {
	this.attributes = [];
	this.classes = [];
	this.feats = [];
	this.skills = [];
}

System.prototype.getAttribute = function(name, searchBy) { return this.getTrait(name, 'attribute', searchBy); }
System.prototype.getSkill = function(name, searchBy) { return this.getTrait(name, 'skill', searchBy); }
System.prototype.getClass = function(name, searchBy) { return this.getTrait(name, 'class', searchBy); }
System.prototype.getFeat = function(name, searchBy) { return this.getTrait(name, 'feat', searchBy); }
System.prototype.getTrait = function(name, traitType, searchBy) {
	if (traitType==null) traitType = 'trait';
	if (searchBy==null) searchBy = 'nameOrAlias';
	
	var haystack;
	switch(traitType) {
		case 'attribute': 
			haystack = this.attributes;
			break
		case 'skill': 
			haystack = this.skills;
			break;
		case 'class': 
			haystack = this.classes;
			break;
		case 'feat': 
			haystack = this.feats;
			break;
		default:
		case 'trait': 
			haystack = this.attributes.concat(this.skills).concat(this.classes).concat(this.feats);
			break;
	}
	
	if (searchBy=='name' || searchBy=='nameOrAlias') {
		for (var i = 0; i < haystack.length; i++) {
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

System.prototype.getFeatsWithAllowed = function(character) {
	// returns a list of all feats, with an additional field denoting if the character is allowed to take that feat
	
	var feats = [];
	
	// things to check: feat prereqs, other prereqs
		
	for (var i = 0; i < this.feats.length; i++) {
		var isAllowed = true;
		var why = '';
		
		// check feat prereqs
		var reqFeats = this.feats[i].featPrereqs.split(',');
		for (var j in reqFeats) {
			if (reqFeats[j]=='') continue;
			if (character.getFeat(reqFeats[j].trim())==null) {
				isAllowed = false;
				why += 'Requires feat: '+reqFeats[j]+'. ';
			}
		}
		
		// check multiple
		if (this.feats[i].multiple=='no') {
			for (var j in character.feats) {
				if (character.feats[j].name==this.feats[i].name) {
					isAllowed = false;
					why += 'Feat may not be taken more than once. ';
				}
			}
		}
		
		// check other prereqs
		/* NEEDS A LOT OF WORK
		if (this.feats[i].otherPrereqs!='') {
			var prereqs = this.feats[i].otherPrereqs.split(',');
			for (var j in prereqs) {
				var sp = prereqs[j].split(' ');
				if (sp.length<2) continue;
				var traitName = sp[0];
				var traitValue = sp[1];
				var trait = character.getTrait(traitName);
				if (!trait) continue;				
				if (trait.getValue().toString()!=traitValue) {
					isAllowed = false;
					warning('Trait "'+traitName+'" must have the value '+traitValue+'. Yours is '+trait.getValue()+'. ');
					why += ('Trait "'+traitName+'" must have the value '+traitValue+'. Yours is '+trait.getValue()+'. ');
				}
			}
		}*/
		
		// add feat to collection
		feats.push(this.feats[i]);
		feats[feats.length-1].isAllowed = isAllowed;
		feats[feats.length-1].why = why;
	}
	
	return feats;
}