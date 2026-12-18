import { Coursework } from "@/components/Coursework";
import { SectionShell } from "@/components/SectionShell";

const labs = [
  {
    title: "Wireless access with RADIUS",
    result: "I created four accounts and configured the access point and wireless controller to use RADIUS. I verified client sign-in with assigned accounts and checked DHCP, DNS and IPv4 settings separately.",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7533952700846325760/",
    label: "Read the LinkedIn lab post",
  },
  {
    title: "A failed mailbox login",
    result: "The simulated mail server accepted connections on ports 25 and 110. I corrected the username and domain mapping, then verified delivery between headquarters and a branch office.",
    href: "https://rejaur-rahman-security.tinklingpaste16.chatgpt.site/#mail",
    label: "Read the investigation",
  },
  {
    title: "SSH records on Ubuntu",
    result: "I used systemctl to confirm that OpenSSH was running on my Ubuntu VM, checked port 22 and compared successful and failed authentication events in journalctl.",
    href: "https://rejaur-rahman-security.tinklingpaste16.chatgpt.site/#work",
    label: "Open the lab notebook",
  },
];

export function SecurityLabs() {
  return (
    <SectionShell id="labs">
      <div className="p-6 sm:p-10">
        <h2 className="text-3xl font-bold text-indigo-700 dark:text-violet-300">Security labs</h2>
        <Coursework />
        <h3 className="mt-10 text-2xl font-semibold">Selected investigations</h3>
        <div className="mt-6 grid gap-7 lg:grid-cols-3">
          {labs.map((lab) => (
            <article key={lab.title} className="flex flex-col gap-4 border-t border-indigo-300 pt-5">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{lab.title}</h3>
              <p className="leading-7 text-slate-700 dark:text-slate-300">{lab.result}</p>
              <a className="mt-auto font-semibold text-indigo-700 underline underline-offset-4 dark:text-violet-300" href={lab.href}>{lab.label}</a>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
