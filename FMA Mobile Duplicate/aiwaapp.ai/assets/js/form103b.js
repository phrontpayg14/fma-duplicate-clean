(function(c){
	c = {};
		$(document).ready(function(){
		grecaptcha.ready(function(){
			$('form[recaptcha-en]').each(function(id,fm,r,e,d){
			fm = $(this);
			id = fm.attr('id');
			e = $('<div id="recaptcha-'+id+'" class="mb-3"></div>');
			d = fm.find('#recaptcha:first');
			if(d.length){
			d.append(e);
			}else{
				d = fm.find(':submit:last');
				if(d.length){
					d.before(e);
				}else{
				fm.append(e);
				}
			}
			r = grecaptcha.render(e[0],{'sitekey':'6LdTtM0SAAAAAGcXdtVZKZ_CqIhfhMzq5nr5bLml'});
				fm.data('recaptcha-id',r);
				fm.on('submit',function(e,r,id){
					id = $(this).data('recaptcha-id');
					r = grecaptcha.getResponse(id);
					if(r=="" || r.length ==0){
					e.preventDefault();
					alert('Recaptcha verification error.');
					return;	
					}
					
				})
			})
			$('form .md-form .form-control').on({
			'input': function(e){
				e = this;
				if(c.runInt !==undefined){
				window.clearTimeout(c.runInt);	
				}
				c.runInt = window.setTimeout(function(){
					if(e.value !==''){
					$(e).nextAll('label:first').addClass('active');
					}else{
					$(e).nextAll('label:first').removeClass('active');
					}
				},200)
					
				}	
			})
		})
		
	})
})()