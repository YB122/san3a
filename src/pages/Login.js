import { PrimaryButton } from "../components/Button.js"
export function login () {
    return `
         <main class="log&reg-page flex flex-col lg:flex-row min-h-screen w-full">

    <!-- Left Side-->
    <section class="log&reg-page__left relative isolate w-full lg:w-1/2 min-h-[320px] lg:min-h-0 flex flex-col justify-between items-start p-6 lg:p-12 text-white bg-[url('/public/images/slider/banner%201.jpg')] bg-cover bg-center">

        <div class="absolute inset-0 bg-black/40 -z-10"></div>

        <a href="#">Back to Marketplace</a>

        <div>
            <blockquote>“Every vessel and weave carries the quiet patience of the hands that shaped it.”</blockquote>

            <small>San3a Partner Workshops · Fez, Amman &amp; Salt</small>
        </div>

    </section>

    <!-- Right Side -->
    <section class="log&reg-page__right w-full lg:w-1/2  bg-[#F7F3E8] text-[#292A25]  flex justify-center items-center p-8">

        <div class="form-cont w-full max-w-md flex flex-col gap-6">

            <!-- Brand -->
            <div>
                <img class="w-36 h-auto" src="/public/images/logo/logo.png" alt="San3a">

                <small>The Art of Making.</small>
            </div>

            <div>
                <h1>Welcome Back</h1>

                <p>Sign in to view your saved pieces, track studio orders, and manage your basket.</p>
            </div>

            <!-- Login form -->
            <form action="" method="post">

                <!-- Username-->
                <div class="flex flex-col">
                    <label for="username">Username or Email</label>

                    <input class="flex-1 flex-col min-w-0 bg-[#FFFFFF] text-[#292A25] rounded-full px-4 py-2.5 text-sm placeholder:text-gray-500 w-full sm:w-auto"   type="text" name="username" id="username" placeholder="name@example.com" autocomplete="username">
                </div>

                <!-- Password -->
                <div>
                    <label for="pass">Password</label>

                    <div>
                        <input class="flex-1 flex-col min-w-0 bg-[#FFFFFF] text-[#292A25] rounded-full px-4 py-2.5 text-sm placeholder:text-gray-500 w-full sm:w-auto"  type="password" name="pass" id="pass" placeholder="Enter your password" autocomplete="current-password">

                    </div>
                </div>

                <!-- Remember me -->
                <div>
                    <div>
                        <input type="checkbox" name="remember-me" id="remember-me">
                        <label for="remember-me">Remember me</label>
                        <a href="#">Forgot password?</a>
                    </div>

                </div>
                 <!-- import primary button-->
                ${PrimaryButton("Sign In")}
            </form>
            <hr>

            <!-- Sign up link -->
            <p>
                New to San3a?
                <a href="#signUp">Create an account</a>
            </p>

        </div>

    </section>

</main>
    `
}