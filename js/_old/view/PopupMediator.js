PopupMediator = {};
	
PopupMediator.registerPopups = function() {
	Controller.register('AddNewLevel',PopupMediator.showAddLevelPopup);
	Controller.register('AddNewFeat',PopupMediator.showAddFeatPopup);
	Controller.register('CloseAllPopups',PopupMediator.closeAllPopups);
}

PopupMediator.closeAllPopups = function() {
	if (document.getElementById('popupContainer'))
		document.getElementById('popupContainer').parentNode.removeChild(document.getElementById('popupContainer'));
	this.addLevelPopup = null;
	//this.featPopup = null;
}

PopupMediator.createPopup = function(innerHTML) {	
	if (document.getElementById('popupContainer')==null) {
		var popupContainer = document.createElement('div');
		popupContainer.setAttribute('id','popupContainer');
		popupContainer.setAttribute('class','popupContainer');
		document.body.appendChild(popupContainer);		
	}
	//document.getElementById('popupContainer').style.display = 'block';
	document.getElementById('popupContainer').innerHTML = '<div id="popupBGHitArea"></div><div class="popupSpacer"></div><div class="popupContainerInner">'+innerHTML+'</div>';
	document.getElementById('popupBGHitArea').addEventListener('click',function() { info('asdf');document.getElementById('popupContainer').parentNode.removeChild(document.getElementById('popupContainer')); });	
}

PopupMediator.showAddLevelPopup = function(character) {	
	if (!this.addLevelPopup) {
		this.addLevelPopup = new ClassPopup({id:'ClassPopup',character:character,system:Application.system});
		this.addLevelPopupHTML = this.addLevelPopup.render();
	}
	
	PopupMediator.createPopup(this.addLevelPopupHTML);
}

PopupMediator.showAddFeatPopup = function(character) {	
	if (!this.addFeatPopup) this.addFeatPopup = new FeatPopup({id:'FeatPopup',character:character,system:Application.system});
	this.addFeatPopupHTML = this.addFeatPopup.render();
	
	PopupMediator.createPopup(this.addFeatPopupHTML);
}