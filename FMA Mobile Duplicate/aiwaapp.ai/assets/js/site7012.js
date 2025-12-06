(function(c){
	c = {};
	
	$('.block.ismodal').each(function(a,b,id){
		id = this.getAttribute('dom-id');
		a = $('<div id="'+id+'" class="modal fade"><div class="modal-dialog modal-xl"><div class="modal-content"><div class="p-0 modal-body"></div></div></div></div>');
		$(this).removeClass('collapse d-none').wrap(a);
		$('a[href*="#'+id+'"]').attr({'data-toggle':'modal','data-target':'#'+id})
	})	
	c.cookie = decodeURIComponent(window.document.cookie);
	if(c.cookie.indexOf('cookieaccpet=1') ===-1){
		mdDialog(function(){
			this.footer = false;
			this.content = '<p class="text-center align-middle">This website uses cookies to improve service and provide tailored content and ads. By using this site, you agree to this use.<button class="btn btn-sm blue white-text text-right float-right">Accept</button></p> ';
			this.oninit = function(){
				this.md = $(this.target+' .modal-dialog').addClass('modal-frame modal-bottom mw-100 m-0');
				this.md.parent().css({'bottom':0,'top':'auto'})
				this.md.find('.modal-content').addClass('bg-dark white-text');
				this.md.find('.modal-body button:first').on('click',{'e':this},function(e,v,y){
					y = new Date();
					y = y.setYear(y.getFullYear()+1);
					v = "cookieaccpet=1; expires="+(new Date(y)).toGMTString()+"; path=/; domain="+location.host+"";
					
					window.document.cookie = v;
					e.data.e.close();
				})
			}	
		})
	}
})()