import { PrimaryButton } from "../components/Button.js"

export function signUp () {
    return `
    <main class="log&reg-page flex flex-col lg:flex-row min-h-screen w-full">

    <!-- Left Side-->
    <section class="log&reg-page__left relative isolate w-full lg:w-1/2 min-h-[320px] lg:min-h-0 flex flex-col justify-between items-start p-6 lg:p-12 text-white bg-[url('/public/images/slider/banner%202.jpg')] bg-cover bg-center">

        <div class="absolute inset-0 bg-black/40 -z-10"></div>

        <a href="#">
            Back to Marketplace
        </a>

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
                <h1>Join san3a</h1>

                <p>Create an account to save favorite handmade pieces and follow your preferred workshop</p>
            </div>

            <!--Sign Up form -->
            <form action="" method="post">

                <!-- Username-->
                <div class="flex flex-col">
                    <label for="username">Username</label>

                    <input class="flex-1 flex-col min-w-0 bg-[#FFFFFF] text-[#292A25] rounded-full px-4 py-2.5 text-sm placeholder:text-gray-500 w-full sm:w-auto"   type="text" name="username" id="username" placeholder="name@example.com" autocomplete="username" required>
                </div>
                <!-- Email -->
                <div class="flex flex-col">
                    <label for="email">Email Address</label>

                    <input class="flex-1 flex-col min-w-0 bg-[#FFFFFF] text-[#292A25] rounded-full px-4 py-2.5 text-sm placeholder:text-gray-500 w-full sm:w-auto"   type="email" name="email" id="email" placeholder="name@example.com" autocomplete="email" required>
                </div>

                <!-- Password -->
                <div class="flex flex-col">
                    <label for="password">Password</label>

                    <input class="flex-1 flex-col min-w-0 bg-[#FFFFFF] text-[#292A25] rounded-full px-4 py-2.5 text-sm placeholder:text-gray-500 w-full sm:w-auto"   type="password" name="password" id="password" placeholder="Minimum 8 characters" required>
                </div>

                <!--Confirm  Password -->
                <div>
                    <label for="confirm-pass">Confirm Password</label>
                    <div>
                        <input class="flex-1 flex-col min-w-0 bg-[#FFFFFF] text-[#292A25] rounded-full px-4 py-2.5 text-sm placeholder:text-gray-500 w-full sm:w-auto"  type="password" name="confirm-pass" id="confirm-pass" placeholder="Re-enter your password" required>
                         
                    </div>
                </div>
                <!-- import Sign up button -->
                ${PrimaryButton("Sign Up")}

            </form>

            <hr>

            <!-- Login link -->
            <p>Already have an account? <a href="#login">Sign in</a></p>

        </div>

    </section>

</main>

    `;
}