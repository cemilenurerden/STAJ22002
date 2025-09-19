import { Component, OnInit, OnDestroy, ElementRef, ViewChild, Renderer2, HostListener } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { NavController } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

interface DockItem {
  icon: string;
  label: string;
  route: string;
  color: string;
}

@Component({
  selector: 'app-floating-dock',
  templateUrl: './floating-dock.component.html',
  styleUrls: ['./floating-dock.component.scss'],
  standalone: false
})
export class FloatingDockComponent implements OnInit, OnDestroy {
  @ViewChild('dockContainer', { static: true }) dockContainer!: ElementRef;

  isVisible = true;
  isDragging = false;
  isExpanded = false;
  isDockActive = false;
  isClicked = false;
  isSnapping = false;
  menuDirection = 'bottom'; // bottom, top, left, right
  
  // Position state - Tab bar üstü için
  private position = { x: 20, y: 80 }; // Default position (tab bar üstü)
  private startPosition = { x: 0, y: 0 };
  private currentPosition = { x: 0, y: 0 };
  
  // Magnetic snap positions - Sadece 2 zone
  private snapPositions = { top: 0, bottom: 100 };
  private lastMoveTime = 0;
  private lastMovePosition = 0;
  private velocity = 0;
  private dragStartPosition = { x: 0, y: 0 };
  private hasDragged = false;
  
  private routerSubscription!: Subscription;
  private menuCheckInterval: any;

  dockItems: DockItem[] = [
    {
      icon: 'chatbubbles',
      label: 'Chatbot',
      route: '/chatbot',
      color: '#4facfe'
    }
  ];

  constructor(
    private router: Router,
    private navCtrl: NavController,
    private renderer: Renderer2
  ) {}

  ngOnInit() {
    console.log('🚀 DOCK COMPONENT INITIALIZED');
    this.loadPosition();
    this.calculateSnapPositions();
    this.updatePosition();
    this.setupRouterSubscription();
    this.setupGlobalDragListeners();
    this.setupWindowResize();
    this.checkMenuOverlay();
    // Check initial visibility based on current route
    this.checkVisibility(this.router.url);
    
    console.log('🔍 INITIAL STATE:', {
      isVisible: this.isVisible,
      currentRoute: this.router.url,
      position: this.position
    });
  }

  ngOnDestroy() {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
    if (this.menuCheckInterval) {
      clearInterval(this.menuCheckInterval);
    }
  }

  private setupRouterSubscription() {
    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.checkVisibility(event.url);
      });
  }

  private checkVisibility(url: string) {
    // Hide only on welcome page and chatbot page
    const hiddenRoutes = [
      '/welcome',    // Welcome page
      '/chatbot',    // Chatbot page
    ];
    
    // Hide dock on specific routes (welcome, chatbot, etc.)
    const shouldHide = hiddenRoutes.some(route => url.includes(route));
    this.isVisible = !shouldHide;
  }

  private calculateSnapPositions() {
    const screenHeight = window.innerHeight;
    const isMobile = window.innerWidth <= 768;
    
    // 2 snap zone tanımla - CSS bottom değerleri
    this.snapPositions = {
      bottom: 80, // Tab bar'ın üstü (ekranın altında)
      top: screenHeight - 400 // Ekranın üst kısmında (search menu bölgesi)
    };
    
    console.log('📍 SNAP POSITIONS FIXED:', {
      bottom: `${this.snapPositions.bottom}px (Tab bar üstü - ekranın altı)`,
      top: `${this.snapPositions.top}px (Search menu - ekranın üstü)`,
      screenHeight: screenHeight,
      calculation: `Top = ${screenHeight} - 400 = ${this.snapPositions.top}`
    });
  }

  private debugVelocity(targetZone: string) {
    console.log('🎯 SNAP DECISION:', {
      currentY: this.position.y,
      velocity: this.velocity,
      userDragDirection: this.velocity > 0 ? '⬇️ DOWN' : (this.velocity < 0 ? '⬆️ UP' : '⏸️ NONE'),
      targetZone: targetZone,
      snapPositions: this.snapPositions,
      willGoTo: targetZone === 'bottom' ? `⬇️ BOTTOM (${this.snapPositions.bottom}px)` : `⬆️ TOP (${this.snapPositions.top}px)`
    });
  }

  private checkMenuOverlay() {
    // Check every 100ms if menu overlay is open (for any additional overlays not caught by route checking)
    this.menuCheckInterval = setInterval(() => {
      // Check for fullscreen menu overlays on any page
      const menuOverlay = document.querySelector('div[style*="position: fixed"][style*="z-index: 9999"]');
      // Check for other potential menu overlays
      const ionMenuOverlay = document.querySelector('ion-menu[open="true"]');
      
      const hasMenuOpen = menuOverlay || ionMenuOverlay;
      
      // First check if we should be hidden due to route
      const currentUrl = this.router.url;
      const hiddenRoutes = ['/welcome', '/chatbot'];
      const shouldHideByRoute = hiddenRoutes.some(route => currentUrl.includes(route));
      
      if (shouldHideByRoute) {
        // Always hide if on hidden route, regardless of menu state
        this.isVisible = false;
      } else if (hasMenuOpen) {
        // Hide due to menu overlay only if not already hidden by route
        this.isVisible = false;
      } else if (!hasMenuOpen && !shouldHideByRoute) {
        // Show only if no menu overlay AND not on hidden route
        this.isVisible = true;
      }
    }, 100);
  }

  private setupGlobalDragListeners() {
    // Global mouse/touch events for drag continuation (dock start event'leri HTML'de)
    this.renderer.listen('document', 'mousemove', (e) => this.onDragMove(e));
    this.renderer.listen('document', 'mouseup', () => this.onDragEnd());

    // Touch events for mobile
    this.renderer.listen('document', 'touchmove', (e) => this.onDragMove(e.touches[0]));
    this.renderer.listen('document', 'touchend', () => this.onDragEnd());
  }

  private setupWindowResize() {
    this.renderer.listen('window', 'resize', () => {
      this.calculateSnapPositions();
      this.constrainPosition();
      this.updatePosition();
    });
  }

  public onDockClick(event: MouseEvent) {
    console.log('🚨🚨🚨 DOCK CLICK EVENT FIRED! 🚨🚨🚨');
    console.log('Click event object:', event);
    console.log('Current state:', {
      isDragging: this.isDragging,
      hasDragged: this.hasDragged,
      timestamp: Date.now()
    });
    
    // Sadece gerçek click ise (drag değilse) toggleExpanded çağır
    if (!this.isDragging && !this.hasDragged) {
      console.log('✅ CALLING TOGGLE EXPANDED');
      this.toggleExpanded();
    } else {
      console.log('❌ Click ignored - was dragging');
    }
  }

  public onDragStart(event: MouseEvent | TouchEvent) {
    console.log('🖱️ DRAG START TRIGGERED');
    // DON'T prevent default immediately - let click event work
    
    this.isDragging = true;
    this.hasDragged = false;
    
    // Get the correct event coordinates
    const clientX = event instanceof MouseEvent ? event.clientX : event.touches[0].clientX;
    const clientY = event instanceof MouseEvent ? event.clientY : event.touches[0].clientY;
    
    // Drag başlangıç pozisyonunu kaydet
    this.dragStartPosition.x = clientX;
    this.dragStartPosition.y = clientY;
    
    // Element'in mevcut hesaplanmış pozisyonunu al
    const element = this.dockContainer.nativeElement;
    const styles = window.getComputedStyle(element);
    const matrix = new DOMMatrix(styles.transform);
    
    // Mevcut transform pozisyonunu kaydet
    const currentX = matrix.m41; // translateX
    const currentY = matrix.m42; // translateY
    
    // Element'in bounding rect'ini al
    const rect = element.getBoundingClientRect();
    
    // Mouse pozisyonu ile element sol üst köşesi arasındaki offset
    this.startPosition.x = clientX - rect.left;
    this.startPosition.y = clientY - rect.top;
    
    // Mevcut pozisyonu güncelle
    this.position.x = currentX;
    this.position.y = currentY;
    
    // Add dragging class for visual feedback
    this.renderer.addClass(element, 'dragging');
  }

  private onDragMove(event: MouseEvent | Touch) {
    if (!this.isDragging) return;

    // Prevent default only during actual drag movement
    if ('preventDefault' in event) {
      event.preventDefault();
    }
    
    // Get correct coordinates for both mouse and touch events
    const clientY = event.clientY;
    
    // Minimum drag distance kontrolü
    const dragDistanceY = Math.abs(clientY - this.dragStartPosition.y);
    const minDragDistance = 5; // 5px minimum drag (daha hassas)
    
    if (dragDistanceY > minDragDistance) {
      this.hasDragged = true;
      console.log('📏 Drag detected - distance:', dragDistanceY + 'px');
    }
    
    // Velocity tracking için zaman ve pozisyon kaydet
    const currentTime = Date.now();
    const currentClientY = clientY;
    
    if (this.lastMoveTime > 0) {
      const timeDiff = currentTime - this.lastMoveTime;
      const positionDiff = currentClientY - this.lastMovePosition; // Raw screen position difference
      this.velocity = positionDiff / timeDiff; // pixels per ms
      
      // Debug velocity calculation
      console.log('Velocity calc:', {
        currentClientY,
        lastPosition: this.lastMovePosition,
        positionDiff,
        timeDiff,
        velocity: this.velocity,
        rawDirection: this.velocity > 0 ? 'SCREEN_DOWN' : 'SCREEN_UP',
        userIntention: this.velocity > 0 ? 'USER_DRAGGED_DOWN' : 'USER_DRAGGED_UP'
      });
    }
    
    this.lastMoveTime = currentTime;
    this.lastMovePosition = currentClientY;
    
    // Sadece Y ekseni için hareket - X sabit kalacak
    // Mouse'u doğru takip etmek için: mouse pozisyonu - başlangıç offset'i
    const newTopY = clientY - this.startPosition.y;
    
    // Mobil ve desktop için farklı constraint'ler
    const isMobile = window.innerWidth <= 768;
    const expandedHeight = isMobile ? 200 : 300;
    
    // Y ekseninde sınırlama - üst ve alt
    const minY = 20;
    const maxY = window.innerHeight - expandedHeight - 20;

    // X sabit kalsın (sağ kenarda), sadece Y değişsin
    this.position.x = 20;
    // CSS bottom değeri olarak hesapla: ekran yüksekliği - yeni top pozisyonu
    this.position.y = window.innerHeight - newTopY;
    
    // Sınırları uygula
    this.position.y = Math.max(minY, Math.min(maxY, this.position.y));

    this.updatePosition();
  }

  private onDragEnd() {
    if (!this.isDragging) return;
    
    this.isDragging = false;
    this.renderer.removeClass(this.dockContainer.nativeElement, 'dragging');
    
    // Sadece gerçek drag varsa snap yap
    if (this.hasDragged) {
      console.log('Real drag detected - snapping to zone');
      this.snapToNearestZone();
    } else {
      console.log('Just a click - no snapping');
    }
    
    // Reset tracking
    this.velocity = 0;
    this.lastMoveTime = 0;
    this.lastMovePosition = 0;
    
    // Reset hasDragged after delay to prevent immediate clicks
    setTimeout(() => {
      this.hasDragged = false;
      console.log('🔓 Drag state reset - clicks now allowed');
    }, 100); // Çok hızlı click izni
  }

  private snapToNearestZone() {
    const currentY = this.position.y;
    const velocityThreshold = 0.2; // Increased for more intentional drags
    const snapThreshold = 50; // Reduced - only snap when very close
    
    // Calculate distances to 2 snap zones
    const distances = {
      top: Math.abs(currentY - this.snapPositions.top),
      bottom: Math.abs(currentY - this.snapPositions.bottom)
    };
    
    // Find nearest zone
    let targetZone = distances.bottom < distances.top ? 'bottom' : 'top';
    let minDistance = Math.min(distances.bottom, distances.top);
    
    // Velocity-based override: follow user drag direction
    if (Math.abs(this.velocity) > velocityThreshold) {
      if (this.velocity > 0) {
        // User dragged DOWN (positive screen movement) → snap to BOTTOM zone
        targetZone = 'bottom';
        console.log('✅ User dragged DOWN → Going to BOTTOM zone (80px)');
      } else if (this.velocity < 0) {
        // User dragged UP (negative screen movement) → snap to TOP zone  
        targetZone = 'top';
        console.log('✅ User dragged UP → Going to TOP zone (' + this.snapPositions.top + 'px)');
      }
    } else {
      console.log('⚡ Velocity too low, using nearest zone logic');
    }
    
    // Only snap if very close to a zone OR has strong velocity intention
    const hasStrongVelocity = Math.abs(this.velocity) > velocityThreshold;
    const isVeryClose = minDistance < snapThreshold;
    
    console.log('🔍 SNAP CHECK:', {
      minDistance,
      snapThreshold,
      isVeryClose,
      velocity: this.velocity,
      hasStrongVelocity,
      willSnap: isVeryClose || hasStrongVelocity
    });
    
    if (isVeryClose || hasStrongVelocity) {
      this.debugVelocity(targetZone);
      this.animateToPosition(this.snapPositions[targetZone as keyof typeof this.snapPositions]);
    } else {
      console.log('🚫 NO SNAP - User can drag freely');
    }
  }

  private animateToPosition(targetY: number) {
    console.log(`🎬 ANIMATING TO POSITION: ${targetY}px (current: ${this.position.y}px)`);
    
    this.isSnapping = true;
    this.renderer.addClass(this.dockContainer.nativeElement, 'snapping');
    
    // Update position
    this.position.y = targetY;
    this.updatePosition();
    
    // Remove snapping class after animation
    setTimeout(() => {
      this.isSnapping = false;
      this.renderer.removeClass(this.dockContainer.nativeElement, 'snapping');
      this.savePosition();
      console.log(`✨ ANIMATION COMPLETE: Now at ${targetY}px`);
    }, 1200); // Match CSS transition duration
  }



  private updatePosition() {
    const element = this.dockContainer.nativeElement;
    
    // Sağ alt köşe için positioning - bottom ve right kullan
    this.renderer.setStyle(element, 'right', `${this.position.x}px`);
    this.renderer.setStyle(element, 'bottom', `${this.position.y}px`);
    
    // Transform'u sıfırla
    this.renderer.setStyle(element, 'transform', 'none');
    this.renderer.setStyle(element, 'top', 'auto');
    this.renderer.setStyle(element, 'left', 'auto');
    
    this.updateMenuDirection();
  }

  private updateMenuDirection() {
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    const threshold = 100;

    // Sağ alt köşe -> sol üst
    if (this.position.x > screenWidth - threshold && this.position.y > screenHeight - threshold) {
      this.menuDirection = 'top-left';
    }
    // Sol alt köşe -> sağ üst  
    else if (this.position.x < threshold && this.position.y > screenHeight - threshold) {
      this.menuDirection = 'top-right';
    }
    // Sol üst köşe -> sağ alt
    else if (this.position.x < threshold && this.position.y < threshold) {
      this.menuDirection = 'bottom-right';
    }
    // Sağ üst köşe -> sol alt
    else if (this.position.x > screenWidth - threshold && this.position.y < threshold) {
      this.menuDirection = 'bottom-left';
    }
    // Varsayılan: aşağı
    else {
      this.menuDirection = 'bottom';
    }
  }

  private savePosition() {
    localStorage.setItem('floatingDockPosition', JSON.stringify(this.position));
  }

  private loadPosition() {
    const saved = localStorage.getItem('floatingDockPosition');
    if (saved) {
      const savedPosition = JSON.parse(saved);
      // X her zaman sağ kenarda sabit, sadece Y'yi yükle
      this.position = { x: 20, y: savedPosition.y || this.snapPositions.bottom };
      this.constrainPosition();
    } else {
      // İlk kez yükleniyorsa bottom snap position'da başla
      this.position = { x: 20, y: this.snapPositions.bottom };
    }
  }
  
  private constrainPosition() {
    const isMobile = window.innerWidth <= 768;
    const expandedHeight = isMobile ? 200 : 300;
    
    const minY = 20; // Üstten minimum mesafe
    const maxY = window.innerHeight - expandedHeight - 20; // Alttan minimum mesafe

    // X her zaman sağ kenarda sabit
    this.position.x = 20;
    this.position.y = Math.max(minY, Math.min(maxY, this.position.y));
  }

  toggleExpanded() {
    console.log('🖱️ TOGGLE EXPANDED CALLED');
    
    // Sadece drag sırasında expansion yapma
    if (this.isDragging) {
      console.log('❌ Blocked: Currently dragging');
      return;
    }
    
    // Eğer henüz drag bitmişse expansion yapma
    if (this.hasDragged) {
      console.log('❌ Blocked: Recent drag detected');
      return;
    }
    
    console.log('✅ Click allowed - showing speech bubble');
    
    // Click animasyonu başlat
    this.isClicked = true;
    
    // İlk tıklamada dock'u aktif et ve speech bubble göster
    if (!this.isDockActive) {
      console.log('🚀 First click - activating dock');
      this.isDockActive = true;
      // Kısa bir gecikme sonra konuşma balonunu göster
      setTimeout(() => {
        console.log('💬 Showing speech bubble');
        this.isExpanded = true;
      }, 200);
    } 
    // Dock aktifken, expanded durumunu toggle et
    else {
      console.log('🔄 Toggling speech bubble');
      this.isExpanded = !this.isExpanded;
      // Eğer balon kapanıyorsa dock'u da deaktif et
      if (!this.isExpanded) {
        console.log('🔒 Deactivating dock after close');
        setTimeout(() => {
          this.isDockActive = false;
        }, 400);
      }
    }
    
    // Click animasyonunu kısa süre sonra sıfırla
    setTimeout(() => {
      this.isClicked = false;
    }, 150);
  }

  navigateTo(route: string) {
    if (!this.isDragging) {
      this.isExpanded = false; // Collapse after navigation
      // Navigation sonrası dock'u deaktif et
      setTimeout(() => {
        this.isDockActive = false;
      }, 300);
      this.navCtrl.navigateForward(route);
    }
  }

  onItemClick(event: Event, route: string) {
    event.stopPropagation();
    this.navigateTo(route);
  }

  closeDock() {
    this.isExpanded = false;
    setTimeout(() => {
      this.isDockActive = false;
    }, 400);
  }

  isCurrentRoute(route: string): boolean {
    return this.router.url === route;
  }

  navigateToChat(event?: Event) {
    console.log('🤖 SPEECH BUBBLE CLICKED - Navigating to chatbot...');
    
    if (event) {
      event.stopPropagation(); // Dock'ın toggle'ını engelle
      console.log('Event stopped to prevent dock toggle');
    }
    
    // Speech bubble'ı kapat
    this.isExpanded = false;
    this.isDockActive = false;
    
    // Chatbot sayfasına git
    console.log('Navigating to /chatbot...');
    this.navCtrl.navigateForward('/chatbot');
  }
}
