export function footer () {
    return `
         <!--Footer -->
    <footer class="bg-[#155B50] text-[#F7F3E8] px-6 lg:px-12 py-10 lg:py-16">
        <!-- Main footer content, brand details and navigation -->
        <section class="footer__main-content flex flex-col lg:flex-row gap-8 items-start">
            <!-- Brand -->
            <div class="footer__brand flex flex-col gap-4 min-w-0 w-full lg:basis-2/5">
                <img class="w-36 h-auto brightness-0 invert" src="/public/images/logo/logo.png" alt="san3a-logo">
                <p class="text-sm leading-relaxed max-w-sm">Join our journal for studio dispatches, seasonal small-batch releases, and stories from independent workshops.</p>
                <div class="footer__newsletter">
                    <!--Newstellr-->
                    <form class="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md" action="" method="get">
                        <label for="email" class="sr-only">Email address</label>
                        <input class="flex-1 min-w-0 bg-[#F7F3E8] text-[#292A25] rounded-full px-4 py-2.5 text-sm placeholder:text-gray-500 w-full sm:w-auto" type="email" name="email" id="email" required placeholder="you@example.com">
                        <button class="w-full sm:w-auto bg-[#F7F3E8] text-[#155B50] rounded-full px-5 py-2.5 text-sm font-medium shrink-0 cursor-pointer" type="submit">Subscribe</button>
                    </form>
                </div>

            </div>
            <!--Links-->
            <div class="footer__links flex flex-col sm:flex-row gap-6 w-full lg:basis-3/5 min-w-0">
                <!--Marketplace Links-->
                <div class="footer__marketplace flex-1 min-w-0">
                    <h2 class="text-sm font-semibold mb-3">Marketplace</h2>
                    <ul class="flex flex-col gap-2">
                        <li><a class="text-sm hover:underline transition-colors" href="">Ceramics</a></li>
                        <li><a class="text-sm hover:underline transition-colors" href="">WoodWorks</a></li>
                        <li><a class="text-sm hover:underline transition-colors" href="">Pottery</a></li>
                        <li><a class="text-sm hover:underline transition-colors" href="">Featured Pieces</a></li>
                    </ul>
                </div>
                <!-- San3a links-->
                <div class="footer__about flex-1 min-w-0">
                    <h2 class="text-sm font-semibold mb-3">San3a</h2>
                    <ul class="flex flex-col gap-2">
                        <li><a class="text-sm hover:underline transition-colors" href="">Our Story</a></li>
                        <li><a class="text-sm hover:underline transition-colors" href="">Meet the Makers</a></li>
                        <li><a class="text-sm hover:underline transition-colors" href="">Care &Materials </a></li>
                    </ul>
                </div>
                <!-- Contact Links-->
                <div class="footer__contact flex-1 min-w-0">
                    <h2 class="text-sm font-semibold mb-3">Contact Us</h2>
                    <ul class="flex flex-col gap-2">
                        <li><a class="text-sm break-all hover:underline transition-colors" href="mailto:hello@san3acrafts.com">hello@san3acrafts.com</a></li>
                        <li><a class="text-sm hover:underline transition-colors" href="">WoodWorks</a></li>
                        <li><a class="text-sm hover:underline transition-colors" href="">Pottery</a></li>
                        <li><a class="text-sm hover:underline transition-colors" href="">Featured Pieces</a></li>
                    </ul>
                </div>
            </div>
        </section>

        <hr class="mt-10 mb-8 border-[#F7F3E8]/20">
        
        <!-- Copyright-->
        <section class="footer__bottom-bar flex flex-col md:flex-row justify-between items-center gap-3">
            <small>© 2026 San3a (صَنْعَه) Handmade Crafts Marketplace. All rights reserved.</small>
            <small>The Art of Making.</small>
        </section>
    </footer>
    `
}