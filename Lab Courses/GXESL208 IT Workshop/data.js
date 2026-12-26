var MODS=["Tools","Hardware","Operating systems and Linux","Networking","Shell scripting","Web development"];
var E=[
{m:0,co:4,t:"LaTeX: sections, formatting, lists, figures, tables and references",aim:"Create a section-wise LaTeX report with formatted text, numbered and bulleted lists, figures, tables, equations, citations and a reference list.",
 steps:["Open Overleaf or a local TeX editor and create a report.tex document using the article class.","Load graphicx for images, booktabs for tables, and xcolor for colored text. Keep figure.png and references.bib in the same project folder as report.tex.","Organize content with section and subsection commands. Use textbf for bold, textit for italics, underline for underlining, and textcolor from xcolor to color text.","Create a numbered list with the enumerate environment and a bulleted list with itemize; put each list entry inside an item command.","Write inline math between dollar signs and a displayed equation inside the equation environment. Add labels and refer to them with ref.","Add a figure with includegraphics, caption and label, then add a table using tabular, caption and label. Refer to both in the report.","Cite the lamport1994 entry from references.bib with cite. Use bibliographystyle and bibliography to generate the references section.","For a local build, run pdflatex report.tex, bibtex report, then pdflatex report.tex twice. Overleaf runs these steps when you recompile."],
 code:String.raw`\documentclass{article}
\usepackage{graphicx}
\usepackage{booktabs}
\usepackage{xcolor}
\title{Lab Report}
\author{Your Name}
\begin{document}
\maketitle
\tableofcontents
\section{Introduction}
This report demonstrates common LaTeX features. As explained by
\cite{lamport1994}, a document can be organized into clear sections.

\section{Text formatting}
This is \textbf{bold}, \textit{italic}, and \underline{underlined} text.
Use \textcolor{blue}{blue text} to apply color.

\section{Lists}
Use an enumerate environment for a numbered list:
\begin{enumerate}
  \item Plan the report
  \item Add and format the content
\end{enumerate}
Use itemize for a bulleted list:
\begin{itemize}
  \item Include figures and tables
  \item Cite sources
\end{itemize}

\section{Equations}
An inline equation is $E = mc^2$. Equation~\ref{eq:energy} shows
the same relation as a numbered display.
\begin{equation}
  E = mc^2
  \label{eq:energy}
\end{equation}

\section{Figures}
Place the image file figure.png next to this .tex file.
\begin{figure}[htbp]
  \centering
  \includegraphics[width=0.6\linewidth]{figure.png}
  \caption{Example figure included in the report}
  \label{fig:example}
\end{figure}
See Figure~\ref{fig:example}.

\section{Tables}
\begin{table}[htbp]
  \centering
  \caption{Example measurements recorded during the experiment}
  \label{tab:measurements}
  \begin{tabular}{lc}
    \hline
    Item & Value \\
    \hline
    A & 10 \\
    \hline
    B & 20 \\
    \hline
  \end{tabular}
\end{table}
See Table~\ref{tab:measurements}.

\section{Citations}
The citation \cite{lamport1994} refers to the source listed below.
\bibliographystyle{plain}
\bibliography{references}
\end{document}`,
 output:"Expected result:\nA compiled, section-wise report with bold, italic, underlined and blue text; numbered and bulleted lists; inline and numbered equations; a captioned figure and table with cross-references; an in-text citation; and a generated references section. Add figure.png and references.bib beside report.tex before compiling.",
 vivaMcq:[
  ["Which command loads the package used to insert images?",["\\usepackage{graphicx}","\\usepackage{images}","\\include{graphicx}","\\loadgraphics"],0],
  ["Which command produces the document title from the preamble?",["\\maketitle","\\titlepage","\\printtitle","\\starttitle"],0],
  ["Which environment contains the main content of a LaTeX document?",["document","main","body","article"],0],
  ["Which command starts a numbered section?",["\\section{...}","\\chapterstart{...}","\\heading{...}","\\begin{section}"],0],
  ["Which LaTeX command begins an itemized list?",["\\begin{itemize}","\\liststart","\\items","\\begin{bullets}"],0],
  ["Which character pair commonly marks inline math?",["$ ... $","< ... >","{ ... }","# ... #"],0],
  ["Which environment typesets a numbered display equation?",["equation","mathline","displaymathnumber","formula"],0],
  ["Which command inserts a citation for a bibliography key?",["\\cite{key}","\\refcite{key}","\\bibliographyitem{key}","\\source{key}"],0],
  ["Which command refers to an equation, figure, or table label?",["\\ref{label}","\\caption{label}","\\item{label}","\\title{label}"],0],
  ["Which environment contains the rows and columns inside a table?",["tabular","thebibliography","itemize","equation"],0],
  ["Which command adds the caption text to a figure or table?",["\\caption{...}","\\label{...}","\\cite{...}","\\maketitle"],0],
  ["Which environment creates an automatically numbered list?",["enumerate","itemize","figure","tabular"],0],
  ["Which environment creates a bulleted list?",["itemize","enumerate","equation","table"],0],
  ["What file extension is used for a BibTeX database?",[".bib",".tex",".pdf",".sty"],0],
  ["Which command includes a BibTeX database in a document?",["\\bibliography{references}","\\cite{references}","\\includegraphics{references}","\\bibitem{references}"],0],
  ["Which command selects the bibliography style?",["\\bibliographystyle{plain}","\\label{plain}","\\style{plain}","\\documentclass{plain}"],0],
  ["Which command makes text bold?",["\\textbf{...}","\\textit{...}","\\underline{...}","\\textcolor{...}{...}"],0],
  ["Which command makes text italic?",["\\textit{...}","\\textbf{...}","\\underline{...}","\\section{...}"],0],
  ["Which command underlines text?",["\\underline{...}","\\textbf{...}","\\emph{...}","\\caption{...}"],0],
  ["How do you color text blue in LaTeX?",["Load xcolor and use \\textcolor{blue}{text}","Use \\blue{text} without a package","Load graphicx and use \\includegraphics","Use \\colorimage{text}"],0],
  ["Which command creates a subsection?",["\\subsection{...}","\\sublist{...}","\\begin{subsection}","\\paragraphlist{...}"],0]
 ],
 vivaShort:[
  ["What is the LaTeX preamble?","The section before \\begin{document} where the document class and packages are configured."],
  ["How is inline mathematics written in LaTeX?","Place the math expression between dollar signs, for example $E=mc^2$."],
  ["How do you insert and caption a figure?","Load graphicx, use a figure environment with \\includegraphics and \\caption, then add a \\label for cross-referencing."],
  ["How do you create a table with LaTeX?","Use a table environment with a tabular inside it; use & between columns and \\\\ to end each row."],
  ["How do you cite a source and list its details?","Add a bibliography key, cite it with \\cite{key}, and define its details in the bibliography."],
  ["Why compile a LaTeX document twice when it has citations or cross-references?","The first compilation records reference information; a later compilation resolves the citation and reference numbers."],
  ["How do you create a numbered list and a bulleted list?","Use enumerate for numbered items and itemize for bullet points; put each point in an \\item command."],
  ["How does a .bib file work with a LaTeX document?","Store BibTeX entries in the .bib file, cite an entry by its key, then use bibliography style and bibliography commands to generate the reference list."],
  ["How do you organize content into sections and subsections?","Use commands such as \\section{Introduction} and \\subsection{Background}; LaTeX formats and numbers them."],
  ["How do you make text bold, italic, underlined, and colored?","Use \\textbf{text}, \\textit{text}, and \\underline{text}. Load xcolor and use \\textcolor{blue}{text} for colored text."],
  ["How do you create and cross-reference a numbered equation?","Put the equation in an equation environment, add a \\label, then refer to it in the text with \\ref."],
  ["What is the difference between enumerate and itemize?","The enumerate environment creates a numbered list; itemize creates a bulleted list. Each entry uses \\item."],
  ["How do you add an image and refer to it in the report?","Load graphicx, insert the file with \\includegraphics inside a figure environment, add a caption and label, then refer to it with \\ref."]
 ]},
{m:0,co:4,t:"Development environments",aim:"Set up and use a code editor effectively.",
 steps:["Install VS Code, then Sublime Text and Atom for comparison.","Add extensions (Live Server, a Python or C/C++ pack).","Learn the command palette, multi-cursor editing and the integrated terminal.","Open one project folder in each editor and compare features."],
 code:"Ctrl+Shift+P   command palette\nCtrl+`   integrated terminal\nAlt+Click   add cursor",output:"Expected result:\nThe command palette opens with Ctrl+Shift+P. The integrated terminal\nopens with Ctrl+`; Alt+Click places an additional cursor.",
 vivaMcq:[
  ["Which shortcut opens the VS Code command palette?",["Ctrl+Shift+P","Ctrl+Alt+Del","Ctrl+Q","Shift+F1"],0],
  ["Which shortcut commonly toggles the VS Code integrated terminal?",["Ctrl+`","Ctrl+Shift+P","Alt+F4","Ctrl+S"],0],
  ["What is an editor extension used for?",["Adding editor features","Changing the computer's power supply","Formatting a disk partition","Replacing the operating system"],0],
  ["Which shortcut opens the command palette?",["Ctrl+Shift+P","Ctrl+P only","Alt+F4","Ctrl+Alt+Delete"],0],
  ["Which panel can run shell commands in VS Code?",["Integrated terminal","Outline only","Minimap","Status bar"],0],
  ["Why use version control with a code editor?",["To track and manage changes","To increase monitor brightness","To compile every language automatically","To replace backups entirely"],0]
 ],
 vivaShort:[
  ["What is an editor extension?","An add-on that provides extra features such as language support, formatting, or debugging."],
  ["Why open a project folder rather than one file in an editor?","The editor can show and manage related files and project-level tools together."]
 ],
},
{m:0,co:4,t:"Git and GitHub: create a repository and push files",
 aim:"Create a GitHub account and repository, then use Git to publish and update a project.",
 steps:[
  "Create an account at https://github.com, verify your email address and sign in.",
  "On GitHub, select New repository, enter a repository name, choose public or private, and create it without a README for this first-push workflow.",
  "Open a terminal in your existing project folder. Set your Git author name and the email associated with your GitHub account.",
  "Initialize Git, stage the file you want to publish, commit it, and connect your local project to the empty GitHub repository using its HTTPS URL.",
  "Push the main branch. When prompted, authenticate using GitHub's browser sign-in or a configured SSH key; do not enter your GitHub account password as a Git password.",
  "For later changes, stage the changed file, commit it with a message, and push again. Use git status to check which files are changed or staged."
 ],
 vivaMcq:[
  ["What is Git?",["A version control system","A code editor","A hosting computer","A web browser"],0],
  ["Which command uploads committed changes to a remote repository?",["git push","git add","git status","git init"],0],
  ["What does git add filename do?",["Stages the file for the next commit","Uploads the file immediately","Deletes the remote copy","Creates a GitHub account"],0],
  ["What does origin usually name?",["A remote repository","The current commit message","A local file","A branch protection rule"],0],
  ["What does git commit do?",["Saves staged changes in local history","Uploads all files to GitHub","Creates a remote repository","Downloads a branch"],0],
  ["Which command sets the upstream while pushing main for the first time?",["git push -u origin main","git status -u","git init origin","git add -u main"],0]
 ],
 vivaShort:[
  ["What is the difference between Git and GitHub?","Git is a version control system; GitHub is an online service for hosting Git repositories and collaborating."],
  ["What is a Git repository?","A repository is a project directory whose files and change history are tracked by Git."],
  ["What is the difference between a local and a remote repository?","A local repository is on your computer; a remote repository is hosted elsewhere, for example on GitHub."],
  ["What does git init do?","It initializes a new local Git repository in the current directory."],
  ["What is the staging area, and what does git add do?","The staging area collects changes for the next commit; git add stages the selected file or files."],
  ["What is a commit?","A commit is a saved snapshot of staged changes with a message describing them."],
  ["What does origin mean in git remote add origin <URL>?","origin is the conventional local name for the remote repository URL."],
  ["What does git push -u origin main do?","It pushes the local main branch to origin and sets its upstream, so later pushes can use git push."],
  ["How are git clone and git pull different?","git clone copies a remote repository to your computer; git pull downloads and integrates new changes into an existing local branch."],
  ["Why should you run git status before committing or pushing?","It shows the current branch and which files are changed, staged, or untracked."]
 ],
 code:`# Set the author details Git records on your commits
git config --global user.name "Your Name"
git config --global user.email "you@example.com"

# In your project folder, start a local Git repository
git init
# Use main as the branch name
git branch -M main
# Stage the file you want included in the first commit
git add filename
# Alternatively, stage every changed file with: git add .
# Save the staged changes as a commit
git commit -m "Add first file"
# Link the local repository to the empty GitHub repository (replace placeholders)
git remote add origin https://github.com/USERNAME/REPOSITORY.git
# Push main and set origin/main as its upstream for future pushes
git push -u origin main

# For later changes, check status, stage, commit, and push
git status
git add filename
git commit -m "Update file"
git push`,
 output:"Example first push (messages and commit IDs vary):\nEnumerating objects: ...\nTo https://github.com/USERNAME/REPOSITORY.git\n * [new branch]      main -> main\nBranch 'main' set up to track remote branch 'main' from 'origin'.",
 
},

{m:1,co:1,t:"Computer hardware familiarisation",aim:"Identify the internal and external parts of a computer and explain what each does.",
 steps:["Open the CPU cabinet (with the instructor) and locate the motherboard, CPU, chipset, RAM and card slots.","Find the hard disk or SSD, SMPS, NIC and interface cards, and note which bus each connects to.","List the rear and front ports (USB, HDMI, VGA, RJ45, audio) and the cable used for each.","Sort peripherals into input, output and storage devices.","Check the firmware (BIOS/UEFI) version on the board."],
 code:"lscpu\nlsblk\nlspci\nlsusb",output:"Sample output (varies by computer):\nArchitecture: x86_64\nNAME   SIZE TYPE MOUNTPOINT\nsda    256G disk\n00:1f.6 Ethernet controller: ...\nBus 001 Device 001: ID ...",
 vivaMcq:[
  ["Which component temporarily stores data and instructions currently in use?",["RAM","SSD","SMPS","NIC"],0],
  ["Which item is an output device?",["Keyboard","Scanner","Monitor","Microphone"],2],
  ["Which component converts mains AC into DC power for computer components?",["CPU","SMPS","Chipset","NIC"],1],
  ["Which component executes program instructions?",["CPU","SSD","Monitor","Keyboard"],0],
  ["Which component connects a computer to a network?",["NIC","SMPS","RAM","Heatsink"],0],
  ["Which type of memory loses its contents when power is removed?",["RAM","SSD","Flash drive","Optical disc"],0]
 ],
 vivaShort:[
  ["What is the motherboard's main purpose?","It connects the computer's components and lets them communicate."],
  ["How does RAM differ from an SSD?","RAM is fast, temporary working memory; an SSD stores data persistently."]
 ],
},
{m:2,co:1,t:"Boot process",aim:"Trace what happens from pressing the power button to the login prompt.",
 steps:["Enter BIOS/UEFI setup and note the boot order.","Watch the POST messages and bootloader menu (GRUB) during startup.","Read the kernel messages after boot.","Draw the sequence: POST, firmware, bootloader, kernel, init/systemd, login."],
 code:"dmesg | head -30\njournalctl -b | head\nsystemctl get-default",output:"Sample output (varies by system):\nKernel boot messages appear in the first two commands.\nThe final command may print: graphical.target",
 vivaMcq:[
  ["What does POST do during startup?",["Tests basic hardware","Loads user documents","Starts the browser","Formats the disk"],0],
  ["Which component presents the boot menu on many Linux systems?",["GRUB","Bash","GCC","Docker"],0],
  ["Which command reports the configured systemd default target?",["systemctl get-default","lsblk -f","chmod","ip route"],0],
  ["What is the kernel responsible for?",["Managing hardware and system resources","Editing documents","Rendering web pages","Creating user passwords"],0],
  ["Which stage runs first after the computer is powered on?",["POST","Login","Desktop environment","Shell prompt"],0],
  ["Which program commonly starts Linux after the kernel loads?",["systemd","grep","ls","Git"],0]
 ],
 vivaShort:[
  ["List the main stages of a typical computer boot process.","POST, firmware initialization, bootloader, kernel, system initialization, then login."],
  ["What is the role of the bootloader?","It selects and loads an operating-system kernel."]
 ],
},
{m:2,co:1,t:"Installing Linux and Windows",aim:"Install an operating system in a virtual machine or dual-boot setup.",
 steps:["Create a bootable USB or attach an ISO to a VM (VirtualBox/VMware).","Partition the disk: root (/), swap and, on UEFI systems, an EFI System Partition.","Complete installation: language, user account, time zone.","Reboot and confirm the bootloader lists both systems if dual-booting.","Record the partition layout in your notes."],
 code:"lsblk -f\nsudo fdisk -l",output:"Sample output (varies by disk):\nNAME   FSTYPE LABEL UUID                                 MOUNTPOINTS\nsda\n|-sda1 vfat         XXXX-XXXX                            /boot/efi\n|-sda2 ext4         xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx /\nfdisk lists disk and partition details; administrator privileges may be required.",
 vivaMcq:[
  ["Which partition is used to store UEFI boot files?",["Swap","EFI System Partition","Home","Recovery"],1],
  ["What is swap space primarily used for?",["Extra virtual memory","Firmware settings","User passwords","Network routing"],0],
  ["Which command shows filesystem types and mount points?",["lsblk -f","whoami","ping","chmod"],0],
  ["What is the usual mount point for the root filesystem?",["/","/boot/efi","/swap","/tmp only"],0],
  ["Which firmware interface is commonly used on modern systems?",["UEFI","FTP","SMTP","HTML"],0],
  ["Which action should be done before changing disk partitions?",["Back up important data","Delete the bootloader","Disable all storage","Format every partition"],0]
 ],
 vivaShort:[
  ["What does the root (/) partition contain?","The Linux filesystem hierarchy and operating-system files."],
  ["Why should important files be backed up before partitioning?","Partition changes can erase or make existing data inaccessible."]
 ],
},
{m:2,co:2,t:"Basic Unix/Linux commands",aim:"Use the shell for files, permissions, users and system information.",
 steps:["Create, copy, move and remove files and directories.","Search text with grep and inspect permissions with chmod.","Add a user and set a password.","Read system info: CPU, kernel, disk use, command history.","Time a command and send a message to another user."],
 code:"ls -l; mkdir lab; cp a.txt lab/; mv lab lab2; rmdir lab2\ngrep -n \"error\" log.txt\nchmod 754 script.sh\nsudo useradd -m asha && sudo passwd asha\nhistory | tail; dmesg | tail\ncat /proc/cpuinfo; uname -a; du -sh .\ntime ls; write asha; sudo fdisk -l",output:"Sample results (depend on files and permissions):\n-rwxr-xr-- 1 user group ... script.sh\nlog.txt: matching lines containing error\nLinux ... (kernel and system information)\nDisk usage: ...",
 vivaMcq:[
  ["Which command searches file contents for matching text?",["grep","mkdir","mv","chmod"],0],
  ["In chmod 754, what permission does the group receive?",["rwx","r-x","r--","---"],1],
  ["In chmod 754, what permission does the owner receive?",["rwx","r-x","r--","---"],0],
  ["Which command creates a new directory?",["mkdir","grep","chmod","uname"],0],
  ["Which command displays the current directory path?",["pwd","cp","mv","du"],0],
  ["Which command copies a file?",["cp","mv","rmdir","history"],0]
 ],
 vivaShort:[
  ["What is the difference between cp and mv?","cp copies a file; mv moves or renames it."],
  ["What does sudo do?","It runs a command with elevated privileges when the user is authorized."]
 ],
},
{m:3,co:3,t:"Networking hardware",aim:"Recognise common network devices and cabling.",
 steps:["Inspect an RJ45 connector and a UTP cable; note the colour code (T568A/B).","Compare UTP with fibre optic cable.","Identify switch, router, WAP and modem and state each one’s job.","Locate the NIC on a PC and its link lights."],
 code:"ip link\nethtool eth0",output:"Sample output (interface names and values vary):\n2: eth0: <BROADCAST,MULTICAST,UP> ...\nSpeed: 1000Mb/s\nDuplex: Full",
 vivaMcq:[
  ["Which device commonly forwards frames within a local network using MAC addresses?",["Switch","Modem","Repeater","Projector"],0],
  ["What does a NIC provide?",["A network connection for a computer","Disk partitioning","Power conversion","Display output"],0],
  ["Which device routes traffic between separate IP networks?",["Router","Switch","Keyboard","Monitor"],0],
  ["Which cable type carries data as pulses of light?",["Fibre-optic","UTP copper","Coaxial only","Power cable"],0],
  ["What do link lights on a NIC usually indicate?",["Connection or activity status","Disk capacity","CPU temperature","Screen resolution"],0],
  ["Which connector is commonly used with Ethernet UTP cabling?",["RJ45","HDMI","VGA","Audio jack"],0]
 ],
 vivaShort:[
  ["How does a router differ from a switch?","A router forwards traffic between networks; a switch connects devices within a local network."],
  ["Name one difference between UTP and fibre-optic cable.","UTP carries electrical signals over copper; fibre carries light and supports longer, high-bandwidth links."]
 ],
},
{m:3,co:3,t:"Basic networking commands",aim:"Test connectivity and move files between machines from the command line.",
 steps:["Show interface settings and your IP address.","Ping a host, then trace the route to it.","Look up a domain with nslookup.","Log in remotely with ssh and copy a file with scp.","Try telnet and ftp, and note why ssh/sftp are preferred."],
 code:"ifconfig   # or: ip addr\nping -c 4 8.8.8.8\ntraceroute example.com\nnslookup example.com\nssh user@host\nscp notes.txt user@host:~/\ntelnet host 23\nftp host",output:"Expected results (depend on network and access):\nInterface details and IP addresses are displayed.\nping reports replies and packet-loss statistics.\ntraceroute lists network hops; nslookup returns DNS records.\nssh/scp require valid remote access; telnet/ftp may be unavailable.",
 vivaMcq:[
  ["Which command-line tool looks up DNS information for a domain?",["nslookup","chmod","lsblk","grep"],0],
  ["What does traceroute show?",["Network hops to a destination","File permissions","Open browser tabs","Disk partitions"],0],
  ["Which command tests whether a remote host responds?",["ping","mkdir","history","chmod"],0],
  ["Which command copies a file to a remote host over SSH?",["scp","grep","rmdir","lsblk"],0],
  ["Which protocol provides encrypted remote terminal access?",["SSH","Telnet","FTP","HTTP"],0],
  ["Which command displays local network interface addresses?",["ip addr","latex","git commit","fdisk -w"],0]
 ],
 vivaShort:[
  ["What does ping help you test?","Whether a host is reachable and how long replies take."],
  ["Why is SSH preferred over Telnet for remote login?","SSH encrypts the connection; Telnet sends data without encryption."]
 ],
},
{m:3,co:3,t:"Viewing traffic with Wireshark or Packet Tracer",aim:"Capture packets and read protocol headers.",
 steps:["Select the active interface and start a capture.","Generate traffic: ping, open a web page.","Apply display filters and inspect Ethernet, IP and TCP/ICMP layers.","Follow one TCP stream and note the three-way handshake.","Stop the capture and save it."],
 code:"icmp\nhttp\ntcp.port == 80\nip.addr == 192.168.1.10",output:"Expected result:\nThe capture list shows packets matching the selected filter.\nSelecting a packet reveals its Ethernet, IP, and transport-layer fields.",
 vivaMcq:[
  ["Which Wireshark display filter selects ICMP packets?",["icmp","http","dns","arp"],0],
  ["Which protocol commonly uses destination port 80?",["HTTP","SSH","DNS","DHCP"],0],
  ["What does a Wireshark capture filter do?",["Selects packets to capture","Changes IP addresses","Compiles a program","Creates a VLAN"],0],
  ["Which protocol is commonly used by ping?",["ICMP","HTTP","FTP","SMTP"],0],
  ["Which Wireshark pane shows decoded protocol fields?",["Packet details","Display filter bar","Status bar only","File menu"],0],
  ["What does a packet capture record?",["Network traffic observed on an interface","Keyboard shortcuts","Disk partitions","Source code history"],0]
 ],
 vivaShort:[
  ["What does a Wireshark display filter do?","It limits which captured packets are shown without deleting other captured packets."],
  ["What information can you inspect by expanding a packet's protocol layers?","Header fields and protocol details such as addresses, ports, and control information."]
 ],
},
{m:3,co:3,t:"Configuring a network",aim:"Build a small LAN and confirm that hosts can talk to each other.",
 steps:["In Packet Tracer place two PCs and a switch and connect them with straight-through cables.","Give each PC a static IP in the same subnet, such as 192.168.1.2 and .3 with mask 255.255.255.0.","Ping between the PCs.","Add a router and a second subnet; set the default gateway on each PC.","Save the topology."],
 code:"sudo ip addr add 192.168.1.20/24 dev eth0\nip route\nping 192.168.1.3",output:"Expected result (if the peer is connected and configured):\nThe route table lists the connected subnet and default route.\nPING 192.168.1.3: bytes from 192.168.1.3 ...\nIf there is no reply, check the address, cable, interface, and firewall.",
 vivaMcq:[
  ["What subnet mask corresponds to /24?",["255.255.255.0","255.255.0.0","255.0.0.0","255.255.255.252"],0],
  ["What is the usual role of a default gateway?",["Forward traffic to other networks","Assign file permissions","Store DNS records","Connect a monitor"],0],
  ["Which command displays the IP routing table on Linux?",["ip route","grep","lsusb","chmod"],0],
  ["What must two hosts generally share to communicate directly on the same subnet?",["A compatible network prefix","The same MAC address","The same username","The same hostname"],0],
  ["Which command adds the example address to eth0?",["ip addr add","git push","nslookup","systemctl"],0],
  ["What should be configured as a host's default gateway?",["The router interface on its subnet","The DNS search suffix","The loopback address only","The broadcast address"],0]
 ],
 vivaShort:[
  ["What is a static IP address?","An address manually configured to remain consistent rather than being assigned dynamically."],
  ["What should you check if two computers cannot ping each other on a LAN?","Check IP addresses and subnet masks, link/interface status, firewall rules, and cabling."]
 ],
},
{m:4,co:2,t:"Shell programming (bash)",aim:"Write scripts with variables, conditions and loops.",
 steps:["Create a script, add the shebang and make it executable.","Read input and use arguments.","Write an if statement and a for loop.","Build a small program, such as a file-size report or a multiplication table."],
 code:`#!/bin/bash
read -p "Enter a number: " n
if [ $n -gt 0 ]; then
  for i in 1 2 3 4 5 6 7 8 9 10; do
    echo "$n x $i = $((n*i))"
  done
else
  echo "Enter a positive number"
fi
# run: chmod +x table.sh && ./table.sh`,output:"Example run for input 5:\nEnter a number: 5\n5 x 1 = 5\n5 x 2 = 10\n...\n5 x 10 = 50",
 vivaMcq:[
  ["What does the shebang #!/bin/bash specify?",["The interpreter used to run the script","The script's output file","A Git branch","A loop condition"],0],
  ["Which bash expression performs arithmetic expansion?",["$((a + b))","${a + b}","$(a + b)","[a + b]"],0],
  ["What does $# contain in a bash script?",["Number of positional arguments","Script filename","Last command's output","Current directory"],0],
  ["Which test checks whether n is greater than zero?",["[ $n -gt 0 ]","[ $n -eq 0 ]","[ $n -lt 0 ]","[ $n = 0 ]"],0],
  ["Which command makes table.sh executable?",["chmod +x table.sh","git init","mkdir table.sh","touch +x"],0],
  ["Which keyword starts a bash loop over a list?",["for","case","selectonly","untilfile"],0]
 ],
 vivaShort:[
  ["How do you make a bash script executable?","Run chmod +x script.sh, then execute it with ./script.sh."],
  ["What does a for loop do in a script?","It repeats a block of commands for each item in a sequence or list."]
 ],
},
{m:5,co:4,t:"Create a web page and serve it locally",aim:"Write an HTML and CSS page and view it from a local web server.",
 steps:["Create index.html with a heading, paragraph, list, image and link.","Style it in style.css.","Start a local server in the same folder.","Open it in a browser at the local address and inspect it with developer tools."],
 code:`<!DOCTYPE html>
<html><head><title>My page</title>
<link rel="stylesheet" href="style.css"></head>
<body><h1>Hello, lab</h1><p>My first page.</p></body></html>

# terminal:
python3 -m http.server 8000
# then open http://localhost:8000`,output:"Expected result:\nThe terminal reports that the server is serving on port 8000.\nOpening http://localhost:8000 displays the page with the heading\nHello, lab and the paragraph My first page.",
 vivaMcq:[
  ["Which HTML element creates the largest standard heading?",["<h1>","<head>","<title>","<p>"],0],
  ["What is CSS mainly used for?",["Styling page content","Storing database records","Compiling HTML","Assigning IP addresses"],0],
  ["Which HTML element creates a hyperlink?",["<a>","<linktext>","<href>","<url>"],0],
  ["Which command starts Python's simple local web server on port 8000?",["python3 -m http.server 8000","python3 --browser 8000","git serve 8000","html --listen"],0],
  ["Which file extension is used for a stylesheet?",[".css",".html",".exe",".git"],0],
  ["Which element contains the visible page content?",["<body>","<head>","<meta>","<title>"],0]
 ],
 vivaShort:[
  ["What is the difference between HTML and CSS?","HTML structures the content; CSS controls its presentation and layout."],
  ["What does python3 -m http.server 8000 do?","It serves files from the current directory over HTTP on port 8000."]
 ],
},
{m:5,co:4,t:"Validate forms with JavaScript",aim:"Check form input in the browser before it is submitted.",
 steps:["Build a form with name, email and password fields.","Add a submit handler that checks each field.","Show an error message beside invalid fields and stop submission.","Test with valid and invalid data."],
 code:`<form id="f"><input id="email"><span id="err"></span><button>Send</button></form>
<script>
document.getElementById("f").addEventListener("submit", function(e){
  var v = document.getElementById("email").value;
  if(!/^[^@\\s]+@[^@\\s]+\\.[a-z]{2,}$/i.test(v)){
    e.preventDefault();
    document.getElementById("err").textContent = "Enter a valid email";
  }
});
</script>`,output:"Expected result:\nInvalid email: submission is stopped and “Enter a valid email” appears.\nValid email: the validation error does not appear.",
 vivaMcq:[
  ["Which event is commonly used to validate a form before submission?",["submit","mouseover","resize","load"],0],
  ["Which method prevents the browser's default form submission?",["preventDefault()","querySelector()","appendChild()","toString()"],0],
  ["Which property reads the current value of an input element?",["value","textContent","className","innerWidth"],0],
  ["Which method safely writes plain text into an element?",["textContent","eval","outerHTML only","location.href"],0],
  ["What does an event listener do?",["Runs a function when an event occurs","Creates a CSS file","Starts a server","Changes a Git branch"],0],
  ["Which event is triggered when a user submits a form?",["submit","scroll","mouseenter","keydown only"],0]
 ],
 vivaShort:[
  ["What should happen when the email input is invalid?","Prevent submission and show a clear validation message."],
  ["Why validate form data in the browser?","It gives users quick feedback before data is sent; server-side validation is still required."]
 ],
},
{m:5,co:4,t:"Image slider",aim:"Build a slider with previous and next buttons using HTML, CSS and JavaScript.",
 steps:["Place three or more images in a container and show one at a time.","Add Previous and Next buttons.","Update the visible image from JavaScript and wrap around at both ends.","Style it and make it fit small screens."],
 code:`var i = 0, imgs = document.querySelectorAll(".slide");
function show(n){
  i = (n + imgs.length) % imgs.length;
  imgs.forEach(function(s, k){ s.style.display = k === i ? "block" : "none"; });
}
document.getElementById("next").onclick = function(){ show(i + 1); };
document.getElementById("prev").onclick = function(){ show(i - 1); };
show(0);`,output:"Expected result:\nThe first image appears initially. Next and Previous change the image;\nclicking past either end wraps around to the other end.",
 vivaMcq:[
  ["Which operator is used here to wrap the slider index?",["%","&&","===","+"],0],
  ["What does document.querySelectorAll('.slide') return?",["A collection of matching elements","The page title","A CSS stylesheet","A single number"],0],
  ["Which CSS value hides a slide?",["display: none","display: show","visibility: block","position: hidden"],0],
  ["Which property handles a button click in this example?",["onclick","onresize","onprint","onready"],0],
  ["What does show(0) do when the page loads?",["Displays the first slide","Deletes all slides","Changes the page title","Starts a timer"],0],
  ["Why does the slider need Previous and Next buttons?",["To let users change the displayed slide","To submit a form","To change the browser URL","To install images"],0]
 ],
 vivaShort:[
  ["How does the slider show only one image at a time?","It displays the selected slide and hides the others."],
  ["Why does the show function use modulo with the slide count?","It keeps the index within range and wraps from the last slide to the first, or vice versa."]
 ],
}
];
var CO=["","Hardware and software interfacing","Linux command line and shell programming","Network communication with Wireshark","Websites with HTML, CSS, JS and version control"];
var MK=[["Attendance",5,"c"],["Continuous assessment",25,"c"],["Internal exam",20,"c"],["Procedure and preparatory work",10,"e"],["Conduct and execution",15,"e"],["Result and inference",10,"e"],["Viva voce",10,"e"],["Record",5,"e"]];
