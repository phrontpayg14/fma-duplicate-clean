mdDialogEvents = {};
mdDialogDialogs = {};
function mdDialog(s, data,cb,m,modi,mct) {
	var uid;
	modi = $('div.modal[q_viewmodel_dialog]:last').attr('q_viewmodel_dialog');
	modi = parseInt(modi);
	if (isNaN(modi))
	modi = 0;
	else
	modi += 1;
	$('body').append('<div class="modal fancyscroll" q_viewmodel_dialog="' + modi + '" ></div>');
	document.body.lastChild.innerHTML = '<div class="modal-dialog" role="document"><div class="modal-content"><div class="modal-body"></div></div></div>';
	m = $('div.modal[q_viewmodel_dialog=' + modi + ']');
	m.find('div.modal-content').append('<div class="modal-footer"><button type="button" class="btn btn-secondary d-none btn-sm btn-close" data-close="modal">× Close</button></div>');
	m.modal({
		'show' : false,
		'backdrop' : false,
		'keyboard' : false
		}).on('hidden.bs.modal', function (e, t1, t2) {
		m = $(this);
		t2 = m.data('leo-bs-modal-profile');
		if (m.data('minimized') == true)
		return;
		if(t2.backdrop_element)t2.backdrop_element.remove();
		if (typeof t2.onhide === 'function') {
			t2.onhide();
		};
		if (m.attr('q_viewmodel_dialog') !== "0") {
			//t2.destroy();
			} else {
			m.find('.modal-body').empty();
			m.find('.modal-header').remove();
			m.find('.modal-footer *').not('button[data-close]:first').remove();
		}
	}).on('shown.bs.modal',function(m,t2){
		m = $(this);
		t2 = m.data('leo-bs-modal-profile');
	if (typeof t2.onshow === 'function') {
		t2.onshow();
			}
			if(typeof mdDialogEvents.show==='function'){
				mdDialogEvents.show(t2)
			}
	}).find('.modal-footer button[data-close]:first').click(function (e, t1, t2) {
		t1 = $(this).parents('div.modal[q_viewmodel_dialog]');
		t2 = t1.data('leo-bs-modal-profile');
		t2.close();
	})
	
	stp = (typeof s);
	cb = {
		
		'title' : null,
		'content' : s,
		'footer' : null,
		'size' : 'modal-md',
		'backdrop':false,
		'color' : '',
		'win' : {},
		'oninit':$.noop,
		'close' : function (td) {
			
			if (this.preventDefault == true) {
				return;
			}
			td = this;
			window.setTimeout(function(){
				$(td.target).modal('hide');
			},200)
			
			if(typeof mdDialogEvents.close==='function'){
				mdDialogEvents.close(this,Object.values(mdDialogDialogs))
			}
		},
		'minimize' : function () {
			$(this.target).data('minimized', true).modal('hide');
			
		},
		'maximize' : function () {
			$(this.target).removeData('minimized').modal('show');
			if (typeof this.onshow === 'function') {
				this.onshow();
			}
		},
		'focus' : function () {},
		'openWindow' : function (name, content, pb) {
			if (typeof name == 'string' && name !== ' ' && name.length >= 3) {
				this.win[name] = mdDialog(content, 'child');
				this.win[name].parent = this;
				this.win[name].alias = name;
				$(this.win[name].target).addClass('child');
				pb = $(this.target).css('zIndex').toString().replace(/[^0-9]/g, '');
				if (pb == '')
				pb = 9999;
				else {
					pb = parseInt(pb) + 1;
				};
				$(this.win[name].target).css({
					'position' : 'fixed',
					'z-index' : pb
				});
				} else {
				return null;
			}
			return this.win[name];
		},
		'show' : function (d) {
			d = $(this.target);
			if(this.backdrop===true && d.find('> .modal-backdrop')){
				this.backdrop_element = d.after('<div  class="modal-backdrop fade show"></div>').next();
			}
			d.modal('show');
			if(!this.header)this.header = $(this.target+' .modal-header:first');
			if(this.header.find('.close').length==0){
				this.header.append('<div class="clearfix close" data-close=""><span class="fa fa-times float-right"></span></div>').find('.close:last').on('click',function(){
					$(this).parents('.modal').modal('hide');
				})
			}else{
			$(this.target+' .modal-footer button.btn-close').removeClass('d-none')
			}
			
		},
		'destroy' : function (u) {
			u = $(this.target).data('leo-bs-modal-profile');
			if(this.backdrop_element)this.backdrop_element.remove();
			$(this.target).removeData('leo-bs-modal-profile').remove();
			//$(document.body).removeClass('modal-open');
			
			if (u.parent) {
				delete u.parent.win[u.alias]
			};
			$.each(Object.keys(u), function (i, e) {
				
				delete u[e];
			})
			
			delete mdDialogDialogs[modi];
			u = Object.keys(mdDialogDialogs);
			if(u.length==0){
				$(document.body).removeClass('modal-open').css('overflow','');
			}
			if(typeof mdDialogEvents.destroy==='function'){
				mdDialogEvents.destroy()
			}
		},
		'setcontent' : function (s) {
			if (typeof s === 'function') {
				s = s();
				if (typeof s === 'string')
				this.content = s;
				} else {
				this.content = s;
			}
			$(this.target).find('div.modal-body:first').html(this.content)
		},
		'setfooter' : function (s, m) {
			if (typeof s === 'function') {
				s = s();
				if (typeof s === 'string')
				this.footer = s;
				} else {
				this.footer = s;
			}
			m = $(this.target).find('div.modal-footer:first');
			if (m.length == 0) {
				m = $(this.target + ' div.modal-content').append('<div class="modal-footer">' + this.footer + '</div>');
				} else {
				if (this.footer == "" || this.footer == null) {
					m.show();
					} else {
					m.show().html(this.footer)
				}
			}
		},
		'settitle' : function (s) {
			if (typeof s === 'function') {
				s = s();
				if (typeof s === 'string')
				this.title = s;
				} else {
				this.title = s;
			}
			m = $(this.target).find('div.modal-header:first');
			if (m.length == 0) {
				m = $(this.target + ' div.modal-content').prepend('<div class="modal-header">' + this.title + '</div>');
				} else {
				m.html(this.title)
			}
		},
		'setsize' : function (s) {
			if (typeof s === 'function') {
				s = s();
				if (typeof s === 'string')
				this.size = s;
				} else {
				this.size = s;
			}
			if (this.size == 'large') {
				this.size = "modal-lg"
			} else
			if (this.size == 'small') {
				this.size = "modal-sm"
				} else if (typeof this.size == 'number') {
				m = $(this.target + ' div.modal-dialog').css('width', this.size + '%');
			}
			if (this.size == 'modal-lg' || this.size == 'modal-sm') {
				$(this.target + ' div.modal-dialog').removeClass().addClass('modal-dialog ' + this.size);
			}
		},
		'setcolor' : function (s) {
			if (typeof s === 'string')
			this.color = s;
			if (this.color.indexOf('#') === 0) {
				$(this.target + ' div.modal-content').css('background-color', this.color);
				} else {
				$(this.target + ' div.modal-content').removeClass().addClass('modal-content ' + this.color);
			}
		}
	};
	modi = uid = m.attr('q_viewmodel_dialog');
	cb.target = 'div.modal[q_viewmodel_dialog=' + modi + ']';
	mct = m.get(0).firstChild;
	mct.setAttribute('class', 'modal-dialog ' + cb.size);
	mct.style.width = "";
	tg = mct.childNodes[0];
	tg.style.backgroundColor = "";
	tg.setAttribute('class', 'modal-content ' + cb.color);
	
	m.find('div.modal-footer').show(0);
	if (stp === 'function') {
		cb.content(data);
		if (cb.size == 'large') {
			cb.size = "modal-lg"
		}
		if (cb.size == 'small') {
			cb.size = "modal-sm"
		}
		if (typeof cb.content == 'string') {
			m.find('div.modal-body').empty().html(cb.content);
		}
		mct = m.find('div.modal-content');
		if (typeof cb.title == 'string') {
			mct.prepend('<div class="modal-header"><h4>' + cb.title + '</h4></div>');
		}
		mct.removeClass().addClass('modal-content ' + cb.color);
		mct.parent('.modal-dialog').removeClass().addClass('modal-dialog ' + cb.size);
		ft = (typeof cb.footer);
		if (ft == 'string') {
			m.find('div.modal-footer').show().prepend(cb.footer)
			} else if (ft == 'function') {
			ft = m.find('div.modal-footer');
			cb.footer(ft, data);
			ft.show().children(':not(button,a)').remove();
			} else if (cb.footer === false) {
			ft = m.find('div.modal-footer').hide(0);
		}
		} else if (stp == 'string') {
		m.find('div.modal-body').html(s);
	}
	mdDialogDialogs[modi] = m;
	m.data('leo-bs-modal-profile', cb);
	if(typeof cb.oninit=='function'){
		cb.oninit();
	}
	
	if(typeof cb.show =='function' && !cb.displayMode && cb.displayMode !==0){
		cb.show();
	}
	return cb;
}
